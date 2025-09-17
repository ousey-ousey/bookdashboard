import styled from "styled-components";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Modal from "../../ui/Modal";

import ConfirmDelete from "../../ui/ConfirmDelete";
import { getTrips, deleteTrip } from "../../services/apiTrips";
import { toast } from "react-hot-toast";
import EditTripForm from "./EditTripForm";
import {
  StyledTable,
  StyledHeader,
  StyledBody,
  StyledRow,
  Empty,
} from "../../ui/Table";
import { formatDistanceFromNow, formatCurrency } from "../../utils/helpers";
import Spinner from "../../ui/Spinner";

const Img = styled.img`
  width: 5.6rem;
  height: 5.6rem;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--color-grey-100);
`;

const Price = styled.span`
  color: var(--color-green-700, #15803d);
  font-weight: 600;
`;

const Discount = styled.span`
  color: var(--color-red-700, #b91c1c);
  font-weight: 600;
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.1 rem;
`;

const EditButton = styled.button`
  background: transparent;
  border: 0.0625rem solid var(--color-grey-200);
  color: var(--color-brand-600);

  padding: 0.6rem 1rem;
  border-radius: 0.375rem;
  outline: none;
  cursor: pointer;
  transition: background-color 0.15s ease;
  margin-right: 0.8rem;
  &:focus {
    outline: none;
    box-shadow: none;
  }
  &:hover {
    background-color: var(--color-grey-50);
  }
`;

const DeleteButton = styled.button`
  background: transparent;
  border: 1px solid var(--color-grey-200);
  color: var(--color-red-700, #b91c1c);
  padding: 0.6rem 1rem;
  border-radius: 6px;
  outline: none;
  cursor: pointer;
  transition: background-color 0.15s ease;
  &:focus {
    outline: none;
    box-shadow: none;
  }
  &:hover {
    background-color: var(--color-grey-50);
  }
`;

const columns = "0.6fr 1.2fr 2fr 0.6fr 0.8fr 0.8fr 1fr 0.6fr";

// Align header/body and show vertical separators
const GridHeader = styled(StyledHeader)`
  align-items: center;
  > * {
    border-right: 1px solid var(--color-grey-100);
  }
  > *:last-child {
    border-right: none;
  }
`;

const GridRow = styled(StyledRow)`
  align-items: center;
  > * {
    border-right: 1px solid var(--color-grey-100);
  }
  > *:last-child {
    border-right: none;
  }
`;

export default function TripTable() {
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState(null);

  const {
    data: trips,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["trips"],
    queryFn: getTrips,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTrip,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip deleted");
    },
    onError: (err) => toast.error(err.message || "Failed to delete trip"),
  });

  const handleDelete = (id) => {
    setDeletingId(id);
    deleteMutation.mutate(id, {
      onSettled: () => setDeletingId(null),
    });
  };

  if (isLoading) return <Spinner />;
  if (isError) return <p>Error: {error.message}</p>;
  if (!trips || trips.length === 0)
    return (
      <StyledTable>
        <Empty>No trips found</Empty>
      </StyledTable>
    );

  return (
    <StyledTable>
      <GridHeader columns={columns}>
        <div>Image</div>
        <div>Name</div>
        <div>Description</div>
        <div>Capacity</div>
        <div>Price</div>
        <div>Discount</div>
        <div>Created</div>
        <div></div>
      </GridHeader>

      <StyledBody>
        {trips.map((t) => (
          <GridRow key={t.id} columns={columns}>
            <Img src={t.image} alt={t.name} />
            <div>{t.name}</div>
            <div>{t.description ?? "—"}</div>
            <div>{t.capacity}</div>
            <div>
              <Price>
                {formatCurrency
                  ? formatCurrency(t.regularPrice)
                  : t.regularPrice}
              </Price>
            </div>
            <div>
              {t.discount ? <Discount>{`${t.discount}%`}</Discount> : "—"}
            </div>
            <div>
              {t.created_at ? formatDistanceFromNow(t.created_at) : "—"}
            </div>
            <Actions>
              <Modal>
                <EditButton as={Modal.Open} opens={`edit-trip-${t.id}`}>
                  Edit
                </EditButton>
                <Modal.Window name={`edit-trip-${t.id}`}>
                  <EditTripForm trip={t} onCancel={() => {}} />
                </Modal.Window>
              </Modal>
              <Modal>
                <DeleteButton as={Modal.Open} opens={`delete-trip-${t.id}`}>
                  {deletingId === t.id && deleteMutation.isPending
                    ? "Deleting..."
                    : "Delete"}
                </DeleteButton>
                <Modal.Window name={`delete-trip-${t.id}`}>
                  {deletingId === t.id && deleteMutation.isPending ? (
                    <Spinner />
                  ) : (
                    <ConfirmDelete
                      resource={t.name}
                      disabled={deleteMutation.isPending}
                      onConfirm={() => handleDelete(t.id)}
                    />
                  )}
                </Modal.Window>
              </Modal>
            </Actions>
          </GridRow>
        ))}
      </StyledBody>
    </StyledTable>
  );
}
