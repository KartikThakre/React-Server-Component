//? this was the server component now we are making as client component and trying to get the data from server by using use() Hook
//? also while increing the count value page get reload everytime we just can pass the values as a props to the client component and use it with use () hook here to render the list form server.
//? here simpley we can sya the cilient component waits here for data wghich is coming form the server and render its with the delay for better user experience.

'use client';
import React from 'react';
import { useState,use} from 'react';

export default function UsePromiseDemo({usersPromise}) {
  // await new Promise ((resolve) =>  setTimeout(resolve,2000));
  // const data = await fs.readFile("dummy-db.json", "utf-8");
  // const users = JSON.parse(data);

  const users = use(usersPromise);
  const [count, setCount] = useState(0);

  return (
    <div className='rsc'>
      <h2>RSC with Data Fetching</h2>
      <p>
        Uses <strong>async / await</strong> for data fetching.
      </p>
      <p>
        <button onClick={() => setCount((prevCount) => prevCount + 1)}>Increment</button>
        <span>{count}</span>
      </p>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.title})
          </li>
        ))}
      </ul>
    </div>
  );
}