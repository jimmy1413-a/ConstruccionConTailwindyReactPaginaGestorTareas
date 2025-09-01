export const Estadistica = ({tareas}) => {
    const total = tareas.length;
    const completas = tareas.filter(tarea => tarea.completada).length;
    const porcentaje = total > 0 ? ((completas / total) * 100) : 0;
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-lg mb-8">
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold mb-3">Estadistica de progreso</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{total}</div>
            <div className="text-sm opacity-90">total</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold">{completas}</div>
            <dev className="text-sm opacity-90">completadas</dev>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold">{porcentaje}%</div>
            <div className="text-sm opacity-90">Progreso</div>
          </div>
        </div>
        <div className="mt-4 bg-white opacity-20 rounded-full h-4">                             
            <div className=" bg-yellow-400 h-3 rounded-full transition-all duration-500" style={{width:`${porcentaje}%`}}></div>
        </div>
      </div>
    </div>

  );
};
