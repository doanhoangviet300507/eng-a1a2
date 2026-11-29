import Composer from "@/components/Composer";
export default function Home() {
  return (
    <div className="home">
      <h1>Hôm nay mình học câu gì?</h1>
      <p className="lead">Gõ bằng tiếng Việt cũng được. Mỗi bài chỉ vài phút.</p>
      <Composer />
    </div>
  );
}
