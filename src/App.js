import React from 'react';
import axios from 'axios';
import './App.css';

const testData = [
    {name: "Dan Abramov", avatar_url: "https://avatars0.githubusercontent.com/u/810438?v=4", company: "@facebook"},
    {name: "Sophie Alpert", avatar_url: "https://avatars2.githubusercontent.com/u/6820?v=4", company: "Humu"},
    {name: "Sebastian Markbåge", avatar_url: "https://avatars2.githubusercontent.com/u/63648?v=4", company: "Facebook"},
];
class App extends React.Component {
  state = {
    profiles: []
  }

  addNewProfile = (profileData) => {
    this.setState(prevState => ({
      profiles: [...prevState.profiles, profileData]
    }));
  };

  render() {
    return (
      <div>
        <div className='header'>{this.props.title}</div>
        <Form onSubmit={this.addNewProfile}/> 
        <CardList profiles={this.state.profiles}/>
      </div>
    );
  }
}

class CardList extends React.Component {
  render() {
    console.log('this.props: ', this.props.profiles);
    return (
      <>
        {this.props.profiles.map(profile => <Card profile={profile} />)}
      </>
    )
  }
}

class Form extends React.Component {
  state={userName: ''};
  handleSubmit = async (event) => {
    event.preventDefault();
    console.log(this.state.userName);
    const resp = await axios.get(`https://api.github.com/users/${this.state.userName}`);
    console.log('this.props : ', this.props);
    this.props.onSubmit(resp.data);
    this.setState({userName: ''});
  }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input type='text' 
            value={this.state.userName}
            placeholder='Github username'
            onChange={event => this.setState({ userName: event.target.value })}
            required
        />
        <button>Add Card</button>
      </form>
    )
  }
}

class Card extends React.Component {
  render() {
    const card = this.props.profile;
    return (
      <div className='github-profile'>
        <img src={card.avatar_url}/>
        <div className='info'>
          <div className='name'>{card.name}</div>
          <div className='company'>{card.company}</div>
        </div>
      </div>
    )
  }
}

export default App;
