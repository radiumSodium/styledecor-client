import { useParams } from "react-router-dom";

export default function Booking() {
  const { id } = useParams();

  return (
    <div className="container-max py-12">
      <h1 className="text-3xl font-black">Booking</h1>
      <p className="mt-2 opacity-70">
        Booking page placeholder (private). Service ID:{" "}
        <span className="font-semibold">{id}</span>
      </p>
    </div>
  );
}
