import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #3b4b69;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const CardContainer = styled.div`
  background-color: #344e7a;
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Heading = styled.h1`
  font-family: Roboto;
  color: #ffffff;
  margin-bottom: 20px;
`

export const Card = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  width: 350px;
  height: 200px;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-shadow: 0px 4px 16px 0px #c3cad9;
`

export const CardNumber = styled.p`
  color: #ffffff;
  font-size: 20px;
  margin-bottom: 20px;
`

export const CardholderHeading = styled.p`
  font-size: 14px;
  color: #d3d9e0;
  margin-bottom: 4px;
`

export const CardholderName = styled.p`
  color: #ffffff;
  font-size: 18px;
`

export const FormContainer = styled.div`
  background-color: #ffffff;
  padding: 30px;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  margin-top: 30px;
  border-radius: 12px;
  box-shadow: 0px 4px 16px 0px #475569;
`

export const PaymentHeading = styled.h1`
  font-family: Roboto;
  font-size: 22px;
  color: #475569;
  margin-bottom: 20px;
`

export const Input = styled.input`
  border: 1px solid #c3cad9;
  border-radius: 8px;
  padding: 10px;
  font-size: 16px;
  margin-bottom: 20px;
  outline: none;
  font-family: Roboto;
`
