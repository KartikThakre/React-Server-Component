import ClientDemo from "@/components/ClientDemo";
import DataFetchingDemo from "@/components/DataFetchingDemo";
import RSCDemo from "@/components/RSCDemo";
import ServerActionsDemo from "@/components/ServerActionsDemo";
import UsePromiseDemo from "@/components/UsePromiseDemo";
import { Suspense } from "react";
import fs from "node:fs/promises";
import { resolve } from "node:path";
import { rejects } from "node:assert";
import ErrorBoundary from "@/components/ErrorBoundary";


//? this is the server component we can use async here
//? just create a promise that while loading the data there should some delay arount 2000 ms. for better use experience and also handing the client component logic while handling the state
export default async function Home() {
  const fetchUserPromise = new Promise((resolve,reject) =>
    setTimeout(async () => {
      const data = await fs.readFile("dummy-db.json", "utf-8");
      const users = JSON.parse(data);
      resolve(users);
      //reject(new Error("Failed to fetch users")); // Uncomment this line to simulate an error
    }, 2000)
  );

  return (
    <main>
      {/* this is the way to render the server component inside the child component we can't directly ues it as a component inside the child component */}
      <ClientDemo>
        <RSCDemo />
      </ClientDemo>

      {/* for fecthing the data on the server */}
      <DataFetchingDemo/>

      {/* //? for submitting data to the server */}
      <ServerActionsDemo />

      {/* fetching the data from the server by using suspence to avoid lazy loading 
        just for getting better user experience */}

        {/* //? here the ErrorBoundary is used to catch any error that might occur while fetching the data from the server */}
      {/* <ErrorBoundary fallback={<p>Something went wrong while fetching users.</p>}> */}
        <Suspense fallback={<p>Loading Users...</p>}>
          <UsePromiseDemo usersPromise={fetchUserPromise} />
        </Suspense>
      {/* </ErrorBoundary> */}
    </main>
  );
}
