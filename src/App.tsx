import './index.css'
import { useNavigate } from 'react-router'
import { Footprints, Lightbulb, ShieldCheck } from 'lucide-react';

function App() {
  const navigate = useNavigate();

  return (
    <>
      <div className='h-screen w-screen flex flex-col *:p-2 items-center justify-center'>
        <span className='text-4xl'> Listagem de Tarefas </span>
        <div className='flex flex-col'>
          <div>
            <button className='flex flex-row rounded-sm items-center p-3 m-1 w-full text-left *:mr-3 bg-[#C0BE54] hover:bg-[#ABA93F] text-[#262628] cursor-pointer' onClick={() => navigate("/by-step") }> <Footprints/> Algoritmos</button>
          </div>
          <div>
            <button className='flex flex-row rounded-sm items-center p-3 m-1 w-full text-left *:mr-3 bg-[#C0BE54] hover:bg-[#ABA93F] text-[#262628] cursor-pointer' onClick={() => navigate("/portugol") }> <Lightbulb/> Codificação em Portugol</button>
          </div>
          <div>
            <button className='flex flex-row rounded-sm items-center p-3 m-1 w-full text-left *:mr-3 bg-[#C0BE54] hover:bg-[#ABA93F] text-[#262628] cursor-pointer' onClick={() => navigate("/landpage") }> <ShieldCheck/> Landpage sobre Qualidade de Software</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
