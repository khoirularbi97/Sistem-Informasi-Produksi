import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Plus, Edit, Trash2, Loader2 } from 'lucide-react';
import { rencanaPaintingService } from '../../lib/api/rencanaPaintingApi';
import { RencanaPaintingDB } from '../../lib/supabase';
import { toast } from 'sonner';

export function RencanaPaintingCRUD() {
  const [data, setData] = useState<RencanaPaintingDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RencanaPaintingDB | null>(null);
  const [formData, setFormData] = useState({
    tanggal: '',
    shift: '',
    part: '',
    customer: '',
    target_qty: 0,
    warna: '',
    pic: '',
    keterangan: ''
  });

  // Load data when component mounts
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await rencanaPaintingService.getAll();
      setData(result || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingItem) {
        // Update existing record
        await rencanaPaintingService.update(editingItem.id!, formData);
        toast.success('Data berhasil diupdate');
      } else {
        // Create new record
        await rencanaPaintingService.create(formData);
        toast.success('Data berhasil ditambahkan');
      }
      
      // Reload data and close dialog
      await loadData();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving data:', error);
      toast.error('Gagal menyimpan data');
    }
  };

  const handleEdit = (item: RencanaPaintingDB) => {
    setEditingItem(item);
    setFormData({
      tanggal: item.tanggal,
      shift: item.shift,
      part: item.part,
      customer: item.customer,
      target_qty: item.target_qty,
      warna: item.warna,
      pic: item.pic,
      keterangan: item.keterangan || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    
    try {
      await rencanaPaintingService.delete(id);
      toast.success('Data berhasil dihapus');
      await loadData();
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error('Gagal menghapus data');
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingItem(null);
    setFormData({
      tanggal: '',
      shift: '',
      part: '',
      customer: '',
      target_qty: 0,
      warna: '',
      pic: '',
      keterangan: ''
    });
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      tanggal: new Date().toISOString().split('T')[0],
      shift: '',
      part: '',
      customer: '',
      target_qty: 0,
      warna: '',
      pic: '',
      keterangan: ''
    });
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rencana Painting</h1>
          <p className="text-muted-foreground">
            Planning jadwal painting sparepart body motor
          </p>
        </div>
        <Button onClick={handleOpenAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Rencana
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Rencana Painting</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Part</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Target Qty</TableHead>
                <TableHead>Warna</TableHead>
                <TableHead>PIC</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground">
                    Belum ada data
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{new Date(item.tanggal).toLocaleDateString('id-ID')}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.shift}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{item.part}</TableCell>
                    <TableCell>{item.customer}</TableCell>
                    <TableCell>{item.target_qty.toLocaleString()}</TableCell>
                    <TableCell>{item.warna}</TableCell>
                    <TableCell>{item.pic}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(item)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(item.id!)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Rencana Painting' : 'Tambah Rencana Painting'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tanggal">Tanggal</Label>
                <Input
                  id="tanggal"
                  type="date"
                  value={formData.tanggal}
                  onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shift">Shift</Label>
                <Select
                  value={formData.shift}
                  onValueChange={(value) => setFormData({ ...formData, shift: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih shift" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pagi">Pagi</SelectItem>
                    <SelectItem value="Siang">Siang</SelectItem>
                    <SelectItem value="Malam">Malam</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="part">Nama Part</Label>
                <Input
                  id="part"
                  value={formData.part}
                  onChange={(e) => setFormData({ ...formData, part: e.target.value })}
                  placeholder="Contoh: Spakbor Depan"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer">Customer</Label>
                <Input
                  id="customer"
                  value={formData.customer}
                  onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                  placeholder="Contoh: PT Honda"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="target_qty">Target Qty</Label>
                <Input
                  id="target_qty"
                  type="number"
                  value={formData.target_qty}
                  onChange={(e) => setFormData({ ...formData, target_qty: parseInt(e.target.value) })}
                  placeholder="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="warna">Warna</Label>
                <Input
                  id="warna"
                  value={formData.warna}
                  onChange={(e) => setFormData({ ...formData, warna: e.target.value })}
                  placeholder="Contoh: Merah Metalik"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pic">PIC (Person In Charge)</Label>
              <Input
                id="pic"
                value={formData.pic}
                onChange={(e) => setFormData({ ...formData, pic: e.target.value })}
                placeholder="Nama PIC"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keterangan">Keterangan</Label>
              <Textarea
                id="keterangan"
                value={formData.keterangan}
                onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                placeholder="Catatan tambahan (optional)"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Batal
              </Button>
              <Button type="submit">
                {editingItem ? 'Update' : 'Simpan'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
