import { useState, Suspense, lazy } from "react";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";

// Lazy load the components
const TripTable = lazy(() => import("../features/Trips/TripTable"));
const CreateTripForm = lazy(() => import("../features/Trips/CreateTripForm"));

function Trips() {
  const [showForm, setShowForm] = useState(false);
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Trips</Heading>
        <p> filters/search</p>
      </Row>
      <Row type="vertical">
        <Suspense fallback={<Spinner />}>
          <TripTable />
        </Suspense>
        <Button
          onClick={() => {
            setShowForm((showForm) => !showForm);
          }}
        >
          Add a trip
        </Button>
        {showForm && (
          <Suspense fallback={<Spinner />}>
            <CreateTripForm onCancel={() => setShowForm(false)} />
          </Suspense>
        )}
      </Row>
    </>
  );
}

export default Trips;
