import {useState} from 'react'
import {
  AppContainer,
  CardContainer,
  Heading,
  Card,
  CardNumber,
  CardholderHeading,
  CardholderName,
  FormContainer,
  PaymentHeading,
  Input,
} from './styledComponents'

const CreditCard = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardholderName, setCardholderName] = useState('')

  return (
    <AppContainer>
      <CardContainer>
        <Heading>CREDIT CARD</Heading>
        <Card data-testid="creditCard">
          <CardNumber>{cardNumber}</CardNumber>
          <CardholderHeading>CARDHOLDER NAME</CardholderHeading>
          <CardholderName>{cardholderName.toUpperCase()}</CardholderName>
        </Card>
      </CardContainer>
      <FormContainer>
        <PaymentHeading>Payment Method</PaymentHeading>
        <Input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={e => setCardNumber(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Cardholder Name"
          value={cardholderName}
          onChange={e => setCardholderName(e.target.value)}
        />
      </FormContainer>
    </AppContainer>
  )
}

export default CreditCard
