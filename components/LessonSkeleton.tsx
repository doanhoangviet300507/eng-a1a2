export default function LessonSkeleton({ label }: { label: string }) {
  return (
    <div className="skeleton" role="status">
      <p>{label}</p>
      <div className="card" aria-hidden="true">
        <i style={{ width: "55%", height: 28 }} /><i style={{ width: "92%" }} /><i style={{ width: "80%" }} />
        <div className="sk-blocks"><i /><i /><i /></div>
        <i style={{ width: "40%" }} />
      </div>
    </div>
  );
}
