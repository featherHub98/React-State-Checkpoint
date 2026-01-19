import React, { Component } from 'react';
import './App.css';

class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Marcus Aurelius",
        bio: "Roman Emperor from 161 to 180 and a Stoic philosopher. He was the last of the rulers known as the Five Good Emperors.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Ancient_statue_of_emperor_Marcus_Aurelius.jpg/960px-Ancient_statue_of_emperor_Marcus_Aurelius.jpg",
        profession: "Emperor & Philosopher"
      },
      shows: false,
      mountTime: 0 
    };
    this.timer = null;
  }


  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState(prevState => ({
        mountTime: prevState.mountTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, mountTime } = this.state;

    return (
      <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
        <button 
          onClick={this.toggleShow}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <div style={{ marginTop: '20px', color: '#666' }}>
          <p>Time since component mounted: <strong>{mountTime} seconds</strong></p>
        </div>

        {shows && (
          <div style={{ marginTop: '30px', border: '1px solid #ddd', padding: '20px', display: 'inline-block', borderRadius: '10px' }}>
            <img 
              src={person.imgSrc} 
              alt={person.fullName} 
              style={{ width: '200px', borderRadius: '50%' }} 
            />
            <h1>{person.fullName}</h1>
            <h3>{person.profession}</h3>
            <p style={{ maxWidth: '400px', margin: '0 auto' }}>{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;