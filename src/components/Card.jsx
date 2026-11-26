import { Bookmark } from 'lucide-react';

const Card = ({ companyName, companyImage, opening, city, country, tag1, tag2, tag3 }) => {
  return (
    <div className="card">
      <div>
        <div className="top">
          <img src={companyImage} alt={companyName} />
          <button>Save <Bookmark size={14} /></button>
        </div>
        <div className="center">
          <h3>{companyName} <span> 5 days ago</span></h3>
          <h2>{opening}</h2>
          <div className='tag'>
            <h4>{tag1}</h4>
            <h4>{tag2}</h4>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{tag3}</h3>
          <p>{city}, {country}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  );
}

export default Card;