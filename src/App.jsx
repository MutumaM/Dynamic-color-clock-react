import { format } from 'date-fns'

const App = () => {
  return(
    <>
      <p className='clock'>
        {format(new Date(), 'MMMM dd, yyyy - HH:mm:ss')}
    
      </p>
    </>
  );
}

export default App;