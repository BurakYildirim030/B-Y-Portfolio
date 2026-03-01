export default function Header() {
  return (
    <div className="mt-10 justify-center mx-6 ">
    <header className="flex justify-center items-center gap-6 p-6 rounded-lg bg-[#0e1521]">
      <img
        src="/Profilbild.jpg"
        alt="Profilbild"
        className="w-20 h-20 rounded-full object-cover"
      />
      {/* Profil */}
      <div className="flex justify-center items-center">
        <h1 className="text-xl font-bold">Burak Yildirim</h1>
      </div>
     
      {/* Trennlinie */}
      <div className="h-12 w-px bg-gray-300 items-center justify-center" />
      
      {/* Wohnort */}
      <div className="text-sm text-gray-300">
        <p>Berlin, Deutschland</p>
        <p className="mt-2">Burak.yildirim030@outlook.de</p>
      </div>
    </header>
    </div>
  )
}
