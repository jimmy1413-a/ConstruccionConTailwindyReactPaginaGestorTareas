import { HeaderTarea}from "./components/HeaderTarea"
import { Estadistica } from "./components/Estadistica"
function App() {
 const tareas = [
  {id:1, titulo:"prueba", prioridad:"alta",completada:false},
  {id:2, titulo:"prueba2", prioridad:"media",completada:false},
  {id:3, titulo:"prueba3", prioridad:"baja",completada:false},  
 ]  

  return (

    <>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6" >
      <div className="max-w-4xl mx-auto">
    <HeaderTarea/>
    <Estadistica tareas={tareas}/>

        </div>
    </div>
      <h1 className="text-4xl font-bold text-center underline bg-amber-600">TRANS HOTS</h1>
    </>
  )

}
export default App
