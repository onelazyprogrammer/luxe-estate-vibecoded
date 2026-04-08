'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Property } from '@/lib/properties';

const LocationPicker = dynamic(() => import('./LocationPicker'), { ssr: false });

interface PropertyFormProps {
  initialData?: Property;
  isEditing?: boolean;
}

export default function PropertyForm({ initialData, isEditing = false }: PropertyFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    price: initialData?.price || 0,
    price_per_month: initialData?.price_per_month || null,
    type: initialData?.type || 'sale',
    status: initialData?.status || 'active',
    property_type: initialData?.property_type || 'apartment',
    description: initialData?.description || '',
    location: initialData?.location || '',
    area: initialData?.area || 0,
    year_built: initialData?.year_built || new Date().getFullYear(),
    beds: initialData?.beds || 0,
    baths: initialData?.baths || 0,
    parking: initialData?.parking || 0,
    amenities: initialData?.amenities || [] as string[],
    is_featured: initialData?.is_featured || false,
    latitude: initialData?.latitude || -25.2637,
    longitude: initialData?.longitude || -57.5759,
  });

  const [images, setImages] = useState<string[]>(initialData?.images || []);

  const allAmenities = [
    'Piscina', 'Jardín', 'Aire Acondicionado', 'Smart Home', 'Gimnasio', 'Seguridad 24/7', 'Quincho', 'Balcón'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'number' ? (id === 'latitude' || id === 'longitude' ? parseFloat(value) : parseInt(value) || 0) : value
    }));
  };

  const handleAmenityChange = (amenity: string) => {
    setFormData(prev => {
      const amenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities };
    });
  };

  const handleCounterChange = (field: 'beds' | 'baths' | 'parking', delta: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: Math.max(0, (prev[field] as number) + delta)
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setUploading(true);
    const files = Array.from(e.target.files);
    const newImages: string[] = [...images];

    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('properties')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Error uploading image:', uploadError);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('properties')
        .getPublicUrl(filePath);

      newImages.push(publicUrl);
    }

    setImages(newImages);
    setUploading(false);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const slug = formData.title.toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const propertyData = {
      ...formData,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      images,
      slug: isEditing ? initialData?.slug : `${slug}-${Date.now()}`,
    };

    try {
      if (isEditing) {
        const { error } = await supabase
          .from('properties')
          .update(propertyData)
          .eq('id', initialData?.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('properties')
          .insert([propertyData]);
        if (error) throw error;
      }

      router.push('/admin/properties');
      router.refresh();
    } catch (error) {
      console.error('Error saving property:', error);
      alert('Error al guardar la propiedad');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto py-4">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sf-pro">
              <li><a className="hover:text-mosque transition-colors" href="/admin/properties">Propiedades</a></li>
              <li><span className="material-icons text-xs text-gray-400">chevron_right</span></li>
              <li aria-current="page" className="text-nordic">{isEditing ? 'Editar' : 'Añadir Nueva'}</li>
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-nordic tracking-tight mb-2">
              {isEditing ? 'Editar Propiedad' : 'Añadir Nueva Propiedad'}
            </h1>
            <p className="text-base text-gray-500 max-w-2xl font-normal font-sf-pro">
              Complete los detalles a continuación para {isEditing ? 'actualizar el listado' : 'crear un nuevo listado'}. Los campos marcados con * son obligatorios.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={() => router.back()}
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-nordic hover:bg-gray-50 transition-colors font-medium font-sf-pro text-sm"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            form="property-form"
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-mosque hover:bg-nordic text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-sf-pro text-sm disabled:opacity-50"
          >
            <span className="material-icons text-sm">{loading ? 'sync' : 'save'}</span>
            {loading ? 'Guardando...' : 'Guardar Propiedad'}
          </button>
        </div>
      </header>

      <form id="property-form" onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-8 space-y-8">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg">info</span>
              </div>
              <h2 className="text-xl font-bold text-nordic">Información Básica</h2>
            </div>
            <div className="p-8 space-y-6">
              <div className="group">
                <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="title">Título de la Propiedad <span className="text-red-500">*</span></label>
                <input 
                  className="w-full text-base px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro outline-none border" 
                  id="title" 
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="ej. Modern Penthouse con vista al mar" 
                  type="text" 
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="price">Precio <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf-pro text-sm">$</span>
                    <input 
                      className="w-full pl-7 pr-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-medium font-sf-pro outline-none border" 
                      id="price" 
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="0.00" 
                      type="number" 
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="status">Estado</label>
                  <select 
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro cursor-pointer outline-none border" 
                    id="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="active">Activo</option>
                    <option value="pending">Pendiente</option>
                    <option value="sold">Vendido</option>
                    <option value="draft">Borrador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="property_type">Tipo de Propiedad</label>
                  <select 
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro cursor-pointer outline-none border" 
                    id="property_type"
                    value={formData.property_type}
                    onChange={handleInputChange}
                  >
                    <option value="apartment">Apartamento</option>
                    <option value="house">Casa</option>
                    <option value="villa">Villa</option>
                    <option value="commercial">Comercial</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="type">Tipo de Operación</label>
                  <select 
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro cursor-pointer outline-none border" 
                    id="type"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option value="sale">Venta</option>
                    <option value="rent">Alquiler</option>
                  </select>
                </div>
                {formData.type === 'rent' && (
                  <div>
                    <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="price_per_month">Precio Mensual</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf-pro text-sm">$</span>
                      <input 
                        className="w-full pl-7 pr-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-medium font-sf-pro outline-none border" 
                        id="price_per_month" 
                        value={formData.price_per_month || ''}
                        onChange={handleInputChange}
                        placeholder="0.00" 
                        type="number" 
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg">description</span>
              </div>
              <h2 className="text-xl font-bold text-nordic">Descripción</h2>
            </div>
            <div className="p-8">
              <textarea 
                className="w-full px-4 py-3 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro leading-relaxed resize-y min-h-[200px] outline-none border" 
                id="description" 
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe las características de la propiedad, el vecindario y los puntos de venta únicos..."
              ></textarea>
              <div className="mt-2 text-right text-xs text-gray-400 font-sf-pro">
                {formData.description.length} / 2000 caracteres
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-hint-green/30 flex justify-between items-center bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                  <span className="material-icons text-lg">image</span>
                </div>
                <h2 className="text-xl font-bold text-nordic">Galería</h2>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded font-sf-pro uppercase">JPG, PNG, WEBP</span>
            </div>
            <div className="p-8">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50 p-10 text-center hover:bg-hint-green/10 hover:border-mosque/40 transition-colors cursor-pointer group"
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  multiple 
                  onChange={handleImageUpload}
                  accept="image/*"
                />
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-mosque group-hover:scale-110 transition-transform duration-300">
                    <span className="material-icons text-2xl">{uploading ? 'sync' : 'cloud_upload'}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-nordic font-sf-pro">
                      {uploading ? 'Subiendo...' : 'Haz clic o arrastra las imágenes aquí'}
                    </p>
                    <p className="text-xs text-gray-400 font-sf-pro">Tamaño máximo de archivo 5MB por imagen</p>
                  </div>
                </div>
              </div>
              
              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  {images.map((url, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden relative group shadow-sm">
                      <img alt={`Property ${index}`} className="w-full h-full object-cover" src={url} />
                      <div className="absolute inset-0 bg-nordic/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                        <button 
                          type="button"
                          onClick={() => removeImage(index)}
                          className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                        >
                          <span className="material-icons text-sm">delete</span>
                        </button>
                      </div>
                      {index === 0 && (
                        <span className="absolute top-2 left-2 bg-mosque text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm font-sf-pro uppercase tracking-wider">Principal</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 space-y-8">
          {/* Location */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg">place</span>
              </div>
              <h2 className="text-lg font-bold text-nordic">Ubicación</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="location">Dirección completa</label>
                <input 
                  className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none border" 
                  id="location" 
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Calle, Ciudad, Código Postal" 
                  type="text" 
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="latitude">Latitud</label>
                  <input 
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none border" 
                    id="latitude" 
                    value={formData.latitude}
                    onChange={handleInputChange}
                    type="number" 
                    step="any"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="longitude">Longitud</label>
                  <input 
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none border" 
                    id="longitude" 
                    value={formData.longitude}
                    onChange={handleInputChange}
                    type="number" 
                    step="any"
                  />
                </div>
              </div>
              <div className="mt-2">
                <p className="text-xs text-gray-500 mb-3 font-sf-pro italic">O haz clic en el mapa para seleccionar la ubicación:</p>
                <LocationPicker 
                  lat={formData.latitude} 
                  lng={formData.longitude} 
                  onChange={(lat, lng) => setFormData(prev => ({ ...prev, latitude: lat, longitude: lng }))}
                />
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
            <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg">straighten</span>
              </div>
              <h2 className="text-lg font-bold text-nordic">Detalles</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="area">Área (m²)</label>
                  <input 
                    className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro text-sm outline-none border" 
                    id="area" 
                    value={formData.area}
                    onChange={handleInputChange}
                    placeholder="0" 
                    type="number" 
                  />
                </div>
                <div className="group">
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="year_built">Año Construcción</label>
                  <input 
                    className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro text-sm outline-none border" 
                    id="year_built" 
                    value={formData.year_built}
                    onChange={handleInputChange}
                    placeholder="YYYY" 
                    type="number" 
                  />
                </div>
              </div>

              <hr className="border-gray-100" />
              
              <div className="space-y-4">
                {[
                  { id: 'beds', label: 'Habitaciones', icon: 'bed' },
                  { id: 'baths', label: 'Baños', icon: 'shower' },
                  { id: 'parking', label: 'Estacionamiento', icon: 'directions_car' }
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <label className="text-sm font-medium text-nordic font-sf-pro flex items-center gap-2">
                      <span className="material-icons text-gray-400 text-sm">{item.icon}</span> {item.label}
                    </label>
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                      <button 
                        type="button"
                        onClick={() => handleCounterChange(item.id as any, -1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100"
                      >
                        -
                      </button>
                      <span className="w-10 text-center bg-transparent text-nordic text-sm font-medium font-sf-pro">
                        {formData[item.id as keyof typeof formData]}
                      </span>
                      <button 
                        type="button"
                        onClick={() => handleCounterChange(item.id as any, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="border-gray-100" />

              <div>
                <h3 className="text-sm font-bold text-nordic mb-3 font-sf-pro uppercase tracking-wider text-xs text-gray-500">Amenidades</h3>
                <div className="grid grid-cols-1 gap-2">
                  {allAmenities.map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityChange(amenity)}
                        className="w-4 h-4 text-mosque border-gray-300 rounded focus:ring-mosque" 
                      />
                      <span className="text-sm text-gray-700 font-sf-pro group-hover:text-nordic transition-colors">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input 
                    id="is_featured"
                    type="checkbox" 
                    checked={formData.is_featured}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                    className="w-4 h-4 text-mosque border-gray-300 rounded focus:ring-mosque" 
                  />
                  <span className="text-sm font-bold text-mosque font-sf-pro group-hover:text-nordic transition-colors uppercase tracking-widest text-[10px]">Propiedad Destacada</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}
