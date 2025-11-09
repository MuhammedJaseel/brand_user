import { useEffect, useState } from "react";
import { api } from "../services/config";
import { BG } from "../components/librery";

export default function DashboardPage() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    api
      .get("api/user/products")
      .then((res) => {
        setdata(res.data.data);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  return (
    <div className="p-8 flex justify-center">
      <div className="max-w-[1200px] p-8 flex flex-wrap justify-center gap-5">
        {data.map((it: any, k: number) => (
          <div
            key={k}
            className="border rounded-[20px] relative w-[500px]  overflow-hidden bg-no-repeat p-6 flex gap-4 items-center cursor-pointer"
            style={{ backgroundImage: `url(${BG.db})` }}
            // onClick={() => navigate(path)}
          >
            <img src={it.img} className="w-50 h-50 object-cover" />
            <div className="w-full">
              <div className="text-[#4F8FE1] text-[20px]">{it.name}</div>
              <div className="text-[#C7CCD2] flex items-center justify-between mt-2">
                <b className="text-lg">{it.sPrice} AED</b>
              </div>
              <div className="">{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
