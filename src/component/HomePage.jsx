import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useEffect, useState } from 'react';
import { Tabs } from 'antd';
import bgImage from '../assets/banner-image.jpg';
import aboutImg from '../assets/Work-image.jpg';
import serviceImg from '../assets/service.jpg';
const onChange = (key) => {
  console.log(key);
};
const items = [
  {
    key: '1',
    label: 'Overview',
    children: (
      <div>
        <h2>Welcome to the Overview</h2>
        <p>
          This section gives you a quick summary of the project goals and
          features. You can explore details in other tabs.
        </p>
        <ul>
          <li>Fast and Responsive</li>
          <li>Clean UI/UX Design</li>
          <li>Scalable Architecture</li>
        </ul>
        <img
          src={serviceImg}
          alt="Sample Illustration"
          style={{ width: '400px' }}
        />
      </div>
    ),
  },
  {
    key: '2',
    label: 'Details',
    children: (
      <div>
        <h2>Project Details</h2>
        <p>
          Here you’ll find an in-depth explanation of the project workflow,
          tools used, and the development methodology.
        </p>
        <p>We ensure that all processes follow agile principles.</p>
      </div>
    ),
  },
  {
    key: '3',
    label: 'Resources',
    children: (
      <div>
        <h2>Additional Resources</h2>
        <p>You can find helpful links, references, and guides here:</p>
        <ul>
          <li>
            <a href="https://ant.design" target="_blank" rel="noreferrer">
              Ant Design Docs
            </a>
          </li>
          <li>
            <a href="https://react.dev" target="_blank" rel="noreferrer">
              React Official Docs
            </a>
          </li>
          <li>
            <a href="https://tailwindcss.com" target="_blank" rel="noreferrer">
              TailwindCSS
            </a>
          </li>
        </ul>
      </div>
    ),
  },
];
const HomePage = () => {
  const [userlist, setUserlist] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((json) => {
        console.log(json);
        setUserlist(json);
      });
  }, []);
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
  };

  return (
    <>
      <section
        className="banner-sec"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="container">
          <div className="banner-content">
            <h1>Your title here</h1>
            <h3>Your subtitle here</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <a href="#" title="Explore">
              Explore
            </a>
          </div>
        </div>
      </section>
      <section className="welcome-sec pt-70 pb-70">
        <div className="container">
          <div className="welcome-heading">
            <h2>About us</h2>
            <h4>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </h4>
          </div>
          <div className="welcome-two-col">
            <div className="welcome-left">
              <img src={aboutImg} alt="welcome-image" />
            </div>
            <div className="welcome-right">
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonial-sec pt-70 pb-70">
        <div className="container">
          <div className="user-slider">
            <Slider {...settings}>
              {userlist.map((user) => {
                return (
                  <div key={user.id} className="user-list">
                    <h2>{user.name}</h2>
                    <p>
                      Email:{' '}
                      <a href="mailto:{user.email}" title="">
                        {user.email}
                      </a>
                    </p>
                    <p>Username: {user.username}</p>
                    <p>
                      Phone:{' '}
                      <a href="tel:{user.phone}" title="">
                        {user.phone}
                      </a>
                    </p>
                    <p>
                      Website:{' '}
                      <a href="www.{user.website}" title="">
                        {user.website}
                      </a>
                    </p>
                    <p>
                      Address: <br />
                      {user.address.street}, {user.address.suite},{' '}
                      {user.address.city} - {user.address.zipcode}
                    </p>
                    <p>
                      Company:
                      <br />
                      {user.company.name}
                      <br /> {user.company.catchPhrase}
                      <br /> {user.company.bs}
                    </p>
                  </div>
                );
              })}
            </Slider>
          </div>
        </div>
      </section>
      <section className="tab-section pt-70 pb-70">
        <div className="container">
          <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
        </div>
      </section>
    </>
  );
};

export default HomePage;
