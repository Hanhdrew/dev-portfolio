export function Navigation() {
  const fullName = "Andrew Rebbe";
  const links = [
    { name: "Home", link: "" },
    { name: "About", link: "" },
    { name: "Projects", link: "" },
    { name: "Contact", link: "" },
  ];

  return (
    <header>
      <h1>{fullName}</h1>
      <button className="nav-btn"></button>
      <nav>
        <ul>
          {links.map((item) => {
            return (
              <li key={item.name}>
                <a href={item.link}>{item.name}</a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
