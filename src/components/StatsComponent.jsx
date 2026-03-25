import React, { useEffect, useState } from 'react'; 
import GameApiClient from '../services/GameApiClient.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

const StatsComponent = (props) => {
  const [userId, setuserID] = useState('');
  const [score, setScore] = useState('');
  const [badges, setBadges] = useState([]);

  const refreshStats = (id) => {
    GameApiClient.getStats(id)
      .then(res => {
        if (res.ok) {
          res.json().then(json => {
              setuserID(json.userId);
              setScore(json.score);
              setBadges(json.badges);
          })  
        } else {
          console.log("Error mapping user id");
          setScore("ServerError");
        }
      });
  }; 

  useEffect(() => {
    refreshStats(props.id);
  }, [props.flag]);

  if (score === "ServerError") { 
    return (
      <div>We're sorry, but we can't display game statistics at this moment.</div>
    );
  }

  return (
    <div>
      <h3>통계</h3>
      <table>
        <tbody>
          <tr>
            <td>사용자 ID:</td>
            <td>{userId}</td>
          </tr>
          <tr>
            <td>점수:</td>
            <td>{score}</td>
          </tr>
          <tr>
            <td>배지:</td>
            <td>{badges.map(b => <span style={{ color: 'brown' }} className="badge" key={b}>{b}</span>)}</td>
          </tr>
        </tbody>
      </table>  
    </div>
  );
}; 

export default StatsComponent;
