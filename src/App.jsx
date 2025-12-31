
import './App.css'
import Button from './components/Button';
import Card from './components/Card';
import Image from './components/Image';
import InputForm from './components/InputForm';
import ListStyle from './components/ListStyle';
import MiniApp from './components/MiniResponsivePage';
import Navbar from './components/Navbar';
import Responsive from './components/Responsive';
import Grid from './components/ResponsiveGridLayout';
import Table from './components/Table';

function App() {

  return (
    <div className='shadow rounded-lg'>
    <Button />
    <br />
      <Image />
      <br />
      <Responsive />
      <br />
      <ListStyle />
      <br />
      <Card />
      <br />
      <Table />
      <br />
      <InputForm />
      <br />
      <Navbar />
      <br />
      <Grid />
      <br />
      <MiniApp />
      </div>
  )

}

export default App
