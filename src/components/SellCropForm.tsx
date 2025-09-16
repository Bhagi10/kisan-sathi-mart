import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { createProduct } from '@/services/productService';
import { useAuth } from '@/contexts/AuthContext';

const categories = ['Seeds', 'Fertilizers', 'Tools', 'Irrigation', 'Pesticides', 'Crops', 'Other'];

const SellCropForm = ({ onClose, initialData, isEdit, onSave }: {
  onClose: () => void,
  initialData?: any,
  isEdit?: boolean,
  onSave?: (data: any) => Promise<void>
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [category, setCategory] = useState(initialData?.category || categories[0]);
  const [quantity, setQuantity] = useState(initialData?.quantity?.toString() || '');
  const [price, setPrice] = useState(initialData?.price?.toString() || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [location, setLocation] = useState(initialData?.location || '');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setCategory(initialData.category || categories[0]);
      setQuantity(initialData.quantity?.toString() || '');
      setPrice(initialData.price?.toString() || '');
      setDescription(initialData.description || '');
      setLocation(initialData.location || '');
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!user || !user.id) {
        toast.error('You must be signed in as a farmer to list a crop.');
        setLoading(false);
        return;
      }
      const data = {
        name,
        category,
        quantity: Number(quantity),
        price: Number(price),
        description,
        images: ['https://source.unsplash.com/featured/?farm,crop'],
        location,
        farmerId: user.id,
      };
      if (isEdit && onSave) {
        await onSave(data);
      } else {
        await createProduct(data);
        toast.success('Crop listed for sale!');
        onClose();
      }
    } catch (err) {
      toast.error(isEdit ? 'Failed to update crop.' : 'Failed to list crop.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Crop' : 'Sell Crop'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Crop Name</label>
            <Input value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label className="block mb-1 font-medium">Category</label>
            <select className="w-full border rounded px-3 py-2" value={category} onChange={e => setCategory(e.target.value)}>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Quantity</label>
            <Input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} required />
          </div>
          <div>
            <label className="block mb-1 font-medium">Price (₹)</label>
            <Input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
          </div>
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <Input value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 font-medium">Location</label>
            <Input value={location} onChange={e => setLocation(e.target.value)} required />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-agri-green hover:bg-agri-green-dark" disabled={loading}>
              {loading ? (isEdit ? 'Saving...' : 'Listing...') : (isEdit ? 'Save Changes' : 'List Crop')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SellCropForm; 