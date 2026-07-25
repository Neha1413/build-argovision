import React from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from '../common/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { MapPin, Sprout, Layers, Maximize } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddFieldModal = ({ isOpen, onClose }) => {
  const { addField } = useApp();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    addField({
      name: data.name,
      cropType: data.cropType,
      areaHectares: parseFloat(data.areaHectares),
      location: data.location,
    });
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register New Field Sector">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Field Name"
          placeholder="e.g. North Basin Plot 4"
          icon={Sprout}
          required
          {...register('name', { required: 'Field name is required' })}
          error={errors.name?.message}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Crop Type"
            placeholder="e.g. Organic Corn"
            icon={Layers}
            required
            {...register('cropType', { required: 'Crop type is required' })}
            error={errors.cropType?.message}
          />
          <Input
            label="Area (Hectares)"
            type="number"
            placeholder="e.g. 45"
            icon={Maximize}
            required
            {...register('areaHectares', { required: 'Area is required', min: 1 })}
            error={errors.areaHectares?.message}
          />
        </div>

        <Input
          label="Geographic Location / Basin"
          placeholder="e.g. Sacramento Basin - Sector 2"
          icon={MapPin}
          required
          {...register('location', { required: 'Location is required' })}
          error={errors.location?.message}
        />

        <div className="pt-4 border-t border-slate-200/60 dark:border-agrodark-border flex justify-end space-x-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            Add Field Sector
          </Button>
        </div>
      </form>
    </Modal>
  );
};
