import "./App.css";

//Component
export default function App() {
  return (
    <div className="App">
      <UserList />
    </div>
  );
}

function UserList() {
  const userName = [
    {
      name: "Arjun",
      link: "https://upload.wikimedia.org/wikipedia/commons/7/77/Big_Nature_%28155420955%29.jpeg",
    },
    {
      name: "Monisha",
      link: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Nature_%28177139207%29.jpeg",
    },
    {
      name: "Saravanan",
      link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0cDYhKe6Pi5pvjGKOFclyhTUDJK_IGkGCMIFqG2Ge7L2MirsNdUPTLoeEkWNHlR5gfJc&usqp=CAU",
    },
  ];
  return (
    <section className="user-List-Container">
      {userName.map((value) => (
        <User name={value.name} link={value.link} />
      ))}
    </section>
  );
}

function User({ name, link }) {
  return (
    <div className="userList">
      <img src={link} className="img_size" />
      <p>
        Hello, <span>{name} 🎆🎆</span>
      </p>
    </div>
  );
}