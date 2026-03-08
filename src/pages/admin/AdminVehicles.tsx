import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const db = supabase.from as any;
const empty = { name: "", type: "", description: "", short_description: "", image: "", images: [] as string[], capacity: 0, price_per_km: "" as string, features: [] as string[], brochure_url: "" };

const AdminVehicles = () => {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(empty);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["admin-vehicles"],
    queryFn: async () => { const { data } = await db("vehicles").select("*").order("created_at", { ascending: false }); return data || []; },
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload = { ...form, price_per_km: form.price_per_km ? Number(form.price_per_km) : null, images: form.images.filter(Boolean), features: form.features.filter(Boolean) };
      if (editing) { const { error } = await db("vehicles").update(payload).eq("id", editing.id); if (error) throw error; }
      else { const { error } = await db("vehicles").insert(payload); if (error) throw error; }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-vehicles"] }); setOpen(false); setEditing(null); setForm(empty); toast({ title: editing ? "Updated" : "Created" }); },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => { const { error } = await db("vehicles").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-vehicles"] }); toast({ title: "Deleted" }); },
  });

  const openEdit = (v: any) => { setEditing(v); setForm({ name: v.name, type: v.type, description: v.description, short_description: v.short_description || "", image: v.image, images: v.images || [], capacity: v.capacity, price_per_km: v.price_per_km?.toString() || "", features: v.features || [], brochure_url: v.brochure_url || "" }); setOpen(true); };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl font-bold">Vehicles ({items.length})</h2>
        <Button onClick={() => { setEditing(null); setForm(empty); setOpen(true); }}><Plus className="w-4 h-4 mr-1" /> Add Vehicle</Button>
      </div>
      {isLoading ? <p>Loading...</p> : (
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Capacity</TableHead><TableHead>Price/km</TableHead><TableHead className="w-24">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {items.map((v: any) => (
              <TableRow key={v.id}>
                <TableCell className="font-medium">{v.name}</TableCell>
                <TableCell>{v.type}</TableCell>
                <TableCell>{v.capacity}</TableCell>
                <TableCell>{v.price_per_km ? `₹${v.price_per_km}` : "-"}</TableCell>
                <TableCell><div className="flex gap-1"><Button size="icon" variant="ghost" onClick={() => openEdit(v)}><Pencil className="w-4 h-4" /></Button><Button size="icon" variant="ghost" onClick={() => remove.mutate(v.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? "Edit Vehicle" : "New Vehicle"}</DialogTitle></DialogHeader>
          <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
              <div className="space-y-2"><Label>Type (e.g. car, tempo, bus)</Label><Input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></div>
              <div className="space-y-2"><Label>Capacity</Label><Input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} /></div>
              <div className="space-y-2"><Label>Price per km (₹)</Label><Input value={form.price_per_km} onChange={(e) => setForm({ ...form, price_per_km: e.target.value })} /></div>
            </div>
            <div className="space-y-2"><Label>Main Image URL</Label><Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
            <div className="space-y-2"><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="space-y-2"><Label>Additional Images (one per line)</Label><Textarea rows={2} value={form.images.join("\n")} onChange={(e) => setForm({ ...form, images: e.target.value.split("\n") })} /></div>
            <div className="space-y-2"><Label>Features (one per line)</Label><Textarea rows={3} value={form.features.join("\n")} onChange={(e) => setForm({ ...form, features: e.target.value.split("\n") })} /></div>
            <div className="space-y-2"><Label>Brochure URL</Label><Input value={form.brochure_url} onChange={(e) => setForm({ ...form, brochure_url: e.target.value })} /></div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVehicles;
