import { useState } from 'react'
import DesignV1 from './DesignV1';
import DesignV2 from './DesignV2';

function App() {
  const [activeVersion, setActiveVersion] = useState('v1');

  return (
    <div>
      <div className="bg-[#17223B] text-white p-4 flex justify-center gap-4">
        <button 
          onClick={() => setActiveVersion('v1')}
          className={`px-4 py-2 font-bold rounded ${activeVersion === 'v1' ? 'bg-[#F37321]' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          Volumen 1: Profesional
        </button>
        <button 
          onClick={() => setActiveVersion('v2')}
          className={`px-4 py-2 font-bold rounded ${activeVersion === 'v2' ? 'bg-[#F37321]' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          Volumen 2: Vanguardia
        </button>
      </div>

      {activeVersion === 'v1' ? <DesignV1 /> : <DesignV2 />}
    </div>
  )
}

export default App
