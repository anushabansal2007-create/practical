import {useState, useEffect} from 'react'
const UserWebsiteList = () => {
    const [user, setusers] = useState([]);

     useEffect(() => {
        fetch:('https://jsonplaceholder.typicode.com/users')
          .then(res =>res.json())
          .then(data => setUsers(data));
  }, []);


  <div>
    <h2>User Contact Details </h2>
     <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Website</th>
          </tr>
        </thead>
        <tbody>
            {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.website}</td>
            </tr>
          ))}
          </tbody>
        </table>
  </div>;
};

export default UserWebsiteList;