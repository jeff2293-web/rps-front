import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const lastAttemptsComponent = (props) => {
  return (
    <table>
            <thead>
            <tr>
                <th>답안 ID</th>
                <th>사용자</th>
                <th>컴퓨터</th>
                <th>결과</th>
            </tr>
            </thead>
            <tbody>
            {props.lastAttempts.map(result =>
                <tr key={result.id} style={{ color: result.outcome === '승'? 'green' : result.outcome === '패'? 'red' : 'black' }}>
                    <td>{result.id}</td>
                    <td>{result.user}</td>
                    <td>{result.opponent}</td>
                    <td>{result.outcome}</td>
                </tr>
            )}
            </tbody>
        </table>
  );
};

export default lastAttemptsComponent;