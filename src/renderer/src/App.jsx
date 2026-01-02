
import Users from './pages/users'
import 'antd/dist/reset.css';

function App() {




  //implemented the basic event trigger , event subscription and one time event subscription pattern
  /*
  useEffect(() => {
    async function loadName() {
      const name = await window.api.getAppName();
      console.log(name);
    }

    loadName();
  }, [])
  const handleOnClick = () => {
    window.api.sayHello("Hello From Renderer")
  }

  window.api.onProgressUpdate((data) => {
    console.log('Progress:', data.percent);
  });


   window.api.onceAppReady((data) => {
    console.log('App status:', data.status);
  });
  */

  return (
    <>
      <div>
        <h1 style={{ textAlign: 'center' }}>User Management</h1>
        <Users />
      </div>
      {/* <img alt="logo" className="logo" src={electronLogo} />
      <div className="creator">Powered by electron-vite</div>
      <div className="text">
        Build an Electron app with <span className="react">React</span>
      </div>
      <p className="tip">
        Please try pressing <code>F12</code> to open the devTool
      </p>
      <div className="actions">
        <div className="action">
          <a href="https://electron-vite.org/" target="_blank" rel="noreferrer">
            Documentation
          </a>
        </div>
        <div className="action">
          <a target="_blank" rel="noreferrer" onClick={handleOnClick}>
            Say Hello
          </a>

        </div>

      </div>
      <Versions></Versions> */}
    </>
  )
}

export default App
