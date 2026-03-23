import { useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { productContext } from '../Context/Context';
import { useNavigate } from 'react-router-dom';

function CardCom(data) {
  const { title, des, img,id,category } = data
  const { setDetailItem } = useContext(productContext)

  const navigate = useNavigate()
  const OnDetailClick = (idd) => {
    console.log(data)
    console.log(idd)
     setDetailItem(title)
    navigate(`/${category}/${idd}`)
  }

 

  return (
    <Card style={{ width: '18rem' }} onClick={() => OnDetailClick(id)}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          {des}
        </Card.Text>
        <Button onClick={() => OnDetailClick(id)} variant="primary" >Show Details</Button>
      </Card.Body >
    </Card>
  );
}

export default CardCom;