import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import { Textarea } from "../../ui/Textarea";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import styled from "styled-components";
import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTrip } from "../../services/apiTrips";
import { uploadImage } from "../../services/uploadImage";
import { toast } from "react-hot-toast";
import Spinner from "../../ui/Spinner";
import { useState } from "react";

const Actions = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
`;

const Error = styled.span`
  color: var(--color-red-700);
  font-size: 1.2rem;
`;

const ImagePreview = styled.div`
  margin-top: 1rem;
  text-align: center;
`;

const PreviewImage = styled.img`
  max-width: 200px;
  max-height: 150px;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
`;

const CurrentImage = styled.div`
  margin-top: 1rem;
  text-align: center;
`;

const CurrentImageLabel = styled.p`
  font-size: 1.2rem;
  color: var(--color-grey-600);
  margin-bottom: 0.5rem;
`;

const CurrentImagePreview = styled.img`
  max-width: 200px;
  max-height: 150px;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
`;

function EditTripForm({ trip, closeModal }) {
  const queryClient = useQueryClient();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      name: trip.name,
      description: trip.description || "",
      capacity: trip.capacity,
      regularPrice: trip.regularPrice,
      discount: trip.discount || 0,
    },
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      if (!validTypes.includes(file.type)) {
        toast.error("Please select a valid image file (JPEG, PNG, GIF, WebP)");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      setIsUploading(true);
      try {
        let imageUrl = trip.image; // Keep existing image by default

        // If a new file is selected, upload it
        if (selectedFile) {
          imageUrl = await uploadImage(selectedFile);
        }

        setIsUploading(false);
        return updateTrip({
          id: trip.id,
          tripData: { ...data, image: imageUrl },
        });
      } catch (error) {
        setIsUploading(false);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip updated successfully!");
      reset();
      setSelectedFile(null);
      setPreviewUrl(null);
      closeModal?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update trip");
    },
  });

  const onSubmit = (data) => {
    // Convert string numbers to actual numbers
    const formattedData = {
      ...data,
      capacity: parseInt(data.capacity, 10),
      regularPrice: parseFloat(data.regularPrice),
      discount: data.discount ? parseInt(data.discount, 10) : 0,
    };
    updateMutation.mutate(formattedData);
  };

  if (updateMutation.isPending || isUploading) {
    return <Spinner />;
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Name">
        <Input
          type="text"
          id="name"
          placeholder="Trip name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
            maxLength: {
              value: 50,
              message: "Name cannot exceed 50 characters",
            },
            pattern: {
              value: /^[a-zA-Z0-9\s\-_]+$/,
              message:
                "Name can only contain letters, numbers, spaces, hyphens, and underscores",
            },
          })}
        />
        {errors.name && <Error>{errors.name.message}</Error>}
      </FormRow>
      <FormRow label="Description">
        <Textarea
          id="description"
          placeholder="Describe the trip..."
          rows="3"
          {...register("description", {
            maxLength: {
              value: 500,
              message: "Description cannot exceed 500 characters",
            },
          })}
        />
        {errors.description && <Error>{errors.description.message}</Error>}
      </FormRow>
      <FormRow label="Capacity">
        <Input
          type="number"
          id="capacity"
          min="1"
          max="1000"
          placeholder="Number of people"
          {...register("capacity", {
            required: "Capacity is required",
            min: {
              value: 1,
              message: "Capacity must be at least 1",
            },
            max: {
              value: 1000,
              message: "Capacity cannot exceed 1000",
            },
            valueAsNumber: true,
          })}
        />
        {errors.capacity && <Error>{errors.capacity.message}</Error>}
      </FormRow>
      <FormRow label="Price ($)">
        <Input
          type="number"
          id="regularPrice"
          min="0"
          step="0.01"
          placeholder="0.00"
          {...register("regularPrice", {
            required: "Price is required",
            min: {
              value: 0,
              message: "Price must be positive",
            },
            max: {
              value: 10000,
              message: "Price cannot exceed $10,000",
            },
            valueAsNumber: true,
          })}
        />
        {errors.regularPrice && <Error>{errors.regularPrice.message}</Error>}
      </FormRow>
      <FormRow label="Discount (%)">
        <Input
          type="number"
          id="discount"
          min="0"
          max="100"
          placeholder="0"
          {...register("discount", {
            min: {
              value: 0,
              message: "Discount must be at least 0%",
            },
            max: {
              value: 100,
              message: "Discount cannot exceed 100%",
            },
            valueAsNumber: true,
          })}
        />
        {errors.discount && <Error>{errors.discount.message}</Error>}
      </FormRow>
      <FormRow label="Trip Image">
        <FileInput
          type="file"
          id="image"
          accept="image/*"
          onChange={handleFileChange}
        />
        {!selectedFile && (
          <CurrentImage>
            <CurrentImageLabel>Current image:</CurrentImageLabel>
            <CurrentImagePreview src={trip.image} alt={trip.name} />
          </CurrentImage>
        )}
        {previewUrl && (
          <ImagePreview>
            <PreviewImage src={previewUrl} alt="New image preview" />
          </ImagePreview>
        )}
      </FormRow>
      <Actions>
        <Button variation="secondary" type="button" onClick={closeModal}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={updateMutation.isPending || isUploading}
        >
          {updateMutation.isPending || isUploading
            ? "Updating..."
            : "Update trip"}
        </Button>
      </Actions>
    </Form>
  );
}

export default EditTripForm;

EditTripForm.propTypes = {
  trip: PropTypes.object.isRequired,
  closeModal: PropTypes.func,
};
