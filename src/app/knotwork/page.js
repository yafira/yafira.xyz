import MobileBack from "@/app/components/MobileBack";

export const metadata = {
  title: "Yafira | knotwork",
};

// the live knotwork site, shown inside the portfolio
export default function KnotworkPage() {
  return (
    <div>
      <MobileBack />
      <iframe
        src="https://knot-work.vercel.app/casestudy"
        title="knotwork, a network graph of my are.na channels"
        style={{ width: "100%", height: "calc(100vh - 80px)", border: 0 }}
      />
    </div>
  );
}
