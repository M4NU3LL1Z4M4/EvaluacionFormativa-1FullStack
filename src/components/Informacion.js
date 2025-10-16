import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function InformacionPrincipal() {
    return (
        <div>
            <div className='row mt-3'>
                <div className='col-lg-6'>
                    <img src='https://media.istockphoto.com/id/1435220822/es/foto/desarrollador-de-software-afroamericano.jpg?s=612x612&w=0&k=20&c=B8yReNE6ryKa1aUVQOun0D3qH_0dg9YE2rN1RBJcmM4=' alt="imagen informacion"></img>
                </div>
                <div className='col-lg-6'>
                    <h1>Mision y Vision</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining</p>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-lg-4'>
                    <Card style={{ width: '18rem' }}>
                        <Card.Img variant="top" src="https://www.gerencia.cl/wp-content/uploads/2019/08/20190822p3.jpg" />
                        <Card.Body>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text>
                                Some quick example text to build on the card title and make up the
                                bulk of the card's content.
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </div>

                <div className='col-lg-4'>

                    <Card style={{ width: '19rem' }}>
                        <Card.Img variant="top" src="https://uvn-brightspot.s3.amazonaws.com/assets/vixes/btg/tech.batanga.com/files/Porque-es-importante-la-memoria-RAM-2.jpg" />
                        <Card.Body>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text>
                                Some quick example text to build on the card title and make up the
                                bulk of the card's content.
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </div>
                <div className='col-lg-4'>
                    <Card style={{ width: '18rem' }}>
                        <Card.Img variant="top" src="https://www.nitro-pc.es/blog/wp-content/uploads/2020/08/nvme.jpg" />
                        <Card.Body>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text>
                                Some quick example text to build on the card title and make up the
                                bulk of the card's content.
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>

    );
}

export default InformacionPrincipal;