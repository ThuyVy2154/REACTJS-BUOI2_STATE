import { useState } from "react";

export default function ExampleGlasses() {
  const [glassesList] = useState([
    {
      id: 1,
      price: 30,
      name: "GUCCI G8850U",
      url: "./glassesImage/v1.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 2,
      price: 50,
      name: "GUCCI G8759H",
      url: "./glassesImage/v2.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 3,
      price: 30,
      name: "DIOR D6700HQ",
      url: "./glassesImage/v3.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 4,
      price: 70,
      name: "DIOR D6005U",
      url: "./glassesImage/v4.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 5,
      price: 40,
      name: "PRADA P8750",
      url: "./glassesImage/v5.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 6,
      price: 60,
      name: "PRADA P9700",
      url: "./glassesImage/v6.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 7,
      price: 80,
      name: "FENDI F8750",
      url: "./glassesImage/v7.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 8,
      price: 100,
      name: "FENDI F8500",
      url: "./glassesImage/v8.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
    {
      id: 9,
      price: 60,
      name: "FENDI F4300",
      url: "./glassesImage/v9.png",
      desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. ",
    },
  ]);

  // 2. State lưu kính đang chọn để render lên người mẫu bên phải
  const [selectedGlass, setSelectedGlass] = useState(null);

  // 3. Render danh sách nút chọn kính bằng map() và key
  const renderListGlasses = () => {
    return glassesList.map((item) => {
      const isSelected = selectedGlass?.id === item.id;

      return (
        <button
          key={item.id}
          type="button"
          onClick={() => setSelectedGlass(item)}
          className={`p-2 border rounded bg-white transition cursor-pointer hover:border-amber-500 ${
            isSelected
              ? "border-amber-500 ring-2 ring-amber-400"
              : "border-gray-300"
          }`}
        >
          <img
            src={`./images/g${item.id}.jpg`}
            alt={item.name}
            className="w-24 h-12 object-contain mx-auto"
          />
        </button>
      );
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('./images/background.jpg')" }}
    >
      <div className="min-h-screen bg-black/50 flex flex-col">
        {/* Header */}
        <header className="bg-black/60 py-5 text-center">
          <h1 className="text-white text-xl font-semibold tracking-wider uppercase">
            TRY GLASSES APP ONLINE
          </h1>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl w-full mx-auto px-4 py-10 flex-1 flex flex-col justify-between gap-10">
          {/* Khu vực 2 người mẫu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 place-items-center">
            {/* Người mẫu bên trái (mẫu đeo sẵn kính) */}
            <div className="relative w-64 shadow-lg overflow-hidden">
              <img
                src="./images/model.jpg"
                alt="Sample Model"
                className="w-full h-auto block"
              />
              <img
                src="./images/v1.png"
                alt="FENDI F8750"
                className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[54%] opacity-90 pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 bg-orange-400/75 p-2.5 text-left">
                <h3 className="text-indigo-700 font-bold text-sm">
                  FENDI F8750
                </h3>
                <p className="text-white text-xs leading-snug mt-0.5">
                  Light pink square lenses define these sunglasses, ending with
                  amother of pearl effect tip.
                </p>
              </div>
            </div>

            {/* Người mẫu bên phải (thay đổi kính theo state selectedGlass) */}
            <div className="relative w-64 shadow-lg overflow-hidden">
              <img
                src="./images/model.jpg"
                alt="Interactive Model"
                className="w-full h-auto block"
              />

              {selectedGlass && (
                <>
                  <img
                    src={selectedGlass.url.replace(
                      "./glassesImage/",
                      "./images/"
                    )}
                    alt={selectedGlass.name}
                    className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[54%] opacity-90 pointer-events-none transition-all duration-200"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-orange-400/75 p-2.5 text-left">
                    <h3 className="text-indigo-700 font-bold text-sm">
                      {selectedGlass.name} - ${selectedGlass.price}
                    </h3>
                    <p className="text-white text-xs leading-snug mt-0.5">
                      {selectedGlass.desc}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Danh sách nút chọn kính */}
          <div className="bg-white p-6 rounded shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {renderListGlasses()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
