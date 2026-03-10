import './App.css'

function App() {
  return (
    <>
      <div className='flex items-center justify-between h-12 bg-slate-900 text-white px-4'>
        <div className='font-bold'>
          logo
        </div>
        <div className='flex gap-2'>
          <span>home</span>
          <span>about</span>
          <span>contact</span>
        </div>
      </ div >
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 text-white font-semibold text-2xl text-center sm:text-sm '>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature one</div>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature two</div>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature three</div>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature four</div>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature five</div>
        <div className='bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-110  '>feature six</div>
      </div>
    </>
  )
}

export default App
