import './App.css'

function App() {

const url = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIvm_ohRtQM5kV95RQKk6s76Oz9suEFHykXA&s"

  return (

    <div className='App'>
      <span> Acontece Aqui </span>
      <header>
        <main>
          <div className="home"> Pagina Inicial </div>
            <div className="corpo">
              <div class="logo">
                <img src= {url} />
              </div>
              <div class="search">
                <input type="text" placeholder="Buscar eventos..."/>
                <button type="button">🔍</button>
              </div>
              <div class="user">
                <div class="avatar-wrapper" id="userToggle">
                <img src="./assets/icon/user.png" alt="Usuário" class="avatar"/>
                <span class="username">Isabel</span>
              </div>
            </div>
          </div>
        </main>
      </header>
    </div>

  )
}

export default App
