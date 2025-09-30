import './App.css'
import StudentCard from './components/StudentCard'; 
function App() {
  return (
    <div className="app">
      <header className="dashboard-header">
        <h1>Student Information Dashboard</h1>
        <p>View and manage student details</p>
      </header>

      <main className="dashboard-main">
        <div className="cards-container">
          <StudentCard
            name="Saeed Alhabib"
            id="202249540"
            department="Information and Computer Science"
          />
          <StudentCard
            name="Saad Habib"
            id="202200000"
            department="Electrical Engineering"
          />
        </div>
      </main>
    </div>
  )
}
export default App
