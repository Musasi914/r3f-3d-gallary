import CanvasConp from "@/components/CanvasConp";
import Overlay from "@/components/Overlay";

export default function Home() {
  return (
    <div>
      <div className="fixed top-0 left-0 w-full h-screen">
        <CanvasConp />
      </div>
      <Overlay />
    </div>
  );
}
