export default function LoadState({ failed, retry }: { failed: boolean; retry: () => void }) {
  return failed
    ? <div role="alert"><p className="alert">Không tải được dữ liệu.</p><button onClick={retry}>Thử lại</button></div>
    : <div className="skeleton" role="status"><span className="sr-only">Đang tải</span><div className="card" aria-hidden="true"><i style={{ width: "60%" }} /><i /><i style={{ width: "75%" }} /></div></div>;
}
