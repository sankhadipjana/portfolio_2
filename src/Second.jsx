function Second() {
  return (
    <div className="w-full h-[100dvh] m-0 p-0 box-border">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
        {/* First Section */}

        <div className="w-full h-full bg-blue-500 flex items-center justify-center">
          <h1 className="text-white text-3xl font-bold">First Section</h1>
        </div>

        {/* Second Section */}

        <div className="w-full h-full bg-purple-500 flex items-center justify-center">
          <h1 className="text-white text-3xl font-bold">Second Section</h1>
        </div>
      </div>
    </div>
  );
}

export default Second;
