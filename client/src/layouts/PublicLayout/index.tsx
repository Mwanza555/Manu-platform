import { Outlet, ScrollRestoration } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";

const PublicLayout = ({ loading = false }: { loading?: boolean }) => {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {loading ? <div className="min-h-[100svh] bg-[#f4f3ef]" /> : <Outlet />}
      </main>
      {!loading && <ScrollRestoration />}
    </>
  );
};

export default PublicLayout;
