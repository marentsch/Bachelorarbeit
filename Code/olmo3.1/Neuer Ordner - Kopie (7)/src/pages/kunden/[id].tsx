import { useRouter } from "next/router";
import KundenDetail from "../components/KundenDetail";

export default function KundenDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  if (typeof id !== "number" || isNaN(id)) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <KundenDetail id={id} />
    </div>
  );
}