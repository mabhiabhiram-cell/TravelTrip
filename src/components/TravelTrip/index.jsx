import {useState} from 'react'
import {HiOutlineExclamationCircle} from 'react-icons/hi2'

import './index.css'

const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details', step: 1},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection', step: 2},
  {stepId: 'GUESTS', displayText: 'Guests', step: 3},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance', step: 4},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation', step: 5},
]

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]

const initialFormState = {
  yourDetailsName: '',
  yourDetailsStartLocation: '',
  yourDetailsEndLocation: '',
  startDateInput: '',
  endDateInput: '',
  adultsCount: 1,
  childrensCount: 0,
  infantsCount: 0,
  isTravelAssitanceCheckboxChecked: false,
  selectedTripValue: travelAssistanceList[0].value,
}

const TravelTrip = () => {
  const [onSelectedStep, setOnSelectedStep] = useState(stepsList[0].stepId)

  const [yourDetailsName, setYourDetailsName] = useState(
    initialFormState.yourDetailsName,
  )
  const [yourDetailsNameErrorMsg, setYourDetailsNameErrorMsg] = useState(false)

  const [yourDetailsStartLocation, setYourDetailsStartLocation] = useState(
    initialFormState.yourDetailsStartLocation,
  )
  const [
    yourDetailsStartLocationErrorMsg,
    setYourDetailsStartLocationErrorMsg,
  ] = useState(false)

  const [yourDetailsEndLocation, setYourDetailsEndLocation] = useState(
    initialFormState.yourDetailsEndLocation,
  )
  const [yourDetailsEndLocationErrorMsg, setYourDetailsEndLocationErrorMsg] =
    useState(false)

  const [startDateInput, setStartDateInput] = useState(
    initialFormState.startDateInput,
  )
  const [endDateInput, setEndDateInput] = useState(
    initialFormState.endDateInput,
  )

  const [startDateInputErrorMsg, setStartDateInputErrorMsg] = useState(false)
  const [endDateInputErrorMsg, setEndDateInputErrorMsg] = useState(false)
  const [endDateLessThanError, setEndDateLessThanError] = useState(false)

  const [adultsCount, setAdultsCount] = useState(initialFormState.adultsCount)
  const [childrensCount, setChildrensCount] = useState(
    initialFormState.childrensCount,
  )
  const [infantsCount, setInfantsCount] = useState(
    initialFormState.infantsCount,
  )

  const [
    isTravelAssitanceCheckboxChecked,
    setIsTravelAssitanceCheckboxChecked,
  ] = useState(initialFormState.isTravelAssitanceCheckboxChecked)

  const [selectedTripValue, setSelectedTripValue] = useState(
    initialFormState.selectedTripValue,
  )

  const resetForm = () => {
    setOnSelectedStep(stepsList[0].stepId)

    setYourDetailsName(initialFormState.yourDetailsName)
    setYourDetailsNameErrorMsg(false)

    setYourDetailsStartLocation(initialFormState.yourDetailsStartLocation)
    setYourDetailsStartLocationErrorMsg(false)

    setYourDetailsEndLocation(initialFormState.yourDetailsEndLocation)
    setYourDetailsEndLocationErrorMsg(false)

    setStartDateInput(initialFormState.startDateInput)
    setEndDateInput(initialFormState.endDateInput)

    setStartDateInputErrorMsg(false)
    setEndDateInputErrorMsg(false)
    setEndDateLessThanError(false)

    setAdultsCount(initialFormState.adultsCount)
    setChildrensCount(initialFormState.childrensCount)
    setInfantsCount(initialFormState.infantsCount)

    setIsTravelAssitanceCheckboxChecked(
      initialFormState.isTravelAssitanceCheckboxChecked,
    )

    setSelectedTripValue(initialFormState.selectedTripValue)
  }

  // YOUR DETAILS

  const onChangeYourDetailsName = event => {
    setYourDetailsNameErrorMsg(false)
    setYourDetailsName(event.target.value)
  }

  const onChangeYourDetailsStartLocation = event => {
    setYourDetailsStartLocationErrorMsg(false)
    setYourDetailsStartLocation(event.target.value)
  }

  const onChangeYourDetailsEndLocation = event => {
    setYourDetailsEndLocationErrorMsg(false)
    setYourDetailsEndLocation(event.target.value)
  }

  const onClickYourDetailsNextBtn = () => {
    if (yourDetailsName === '') {
      setYourDetailsNameErrorMsg(true)
    } else if (yourDetailsStartLocation === '') {
      setYourDetailsStartLocationErrorMsg(true)
    } else if (yourDetailsEndLocation === '') {
      setYourDetailsEndLocationErrorMsg(true)
    } else {
      setOnSelectedStep(stepsList[1].stepId)
    }
  }

  const onSubmitYourDetailsForm = event => {
    event.preventDefault()
  }

  // DATE SELECTION

  const onChangeStartDateInput = event => {
    setStartDateInput(event.target.value)
    setStartDateInputErrorMsg(false)
  }

  const onChangeEndDateInput = event => {
    setEndDateInput(event.target.value)
    setEndDateInputErrorMsg(false)
    setEndDateLessThanError(false)
  }

  const onClickPreviousInDateSelection = () => {
    setOnSelectedStep(stepsList[0].stepId)
  }

  const onClickDateSelectionNextBtn = () => {
    const isEndDateValid = startDateInput < endDateInput

    if (startDateInput === '') {
      setStartDateInputErrorMsg(true)
    } else if (endDateInput === '') {
      setEndDateInputErrorMsg(true)
    } else if (!isEndDateValid) {
      setEndDateLessThanError(true)
    } else {
      setOnSelectedStep(stepsList[2].stepId)
    }
  }

  const onSubmitDateSelectionForm = event => {
    event.preventDefault()
  }

  // GUESTS

  const onClickAdultsDecreaseBtn = () => {
    if (adultsCount > 1) {
      setAdultsCount(prevCount => prevCount - 1)
    }
  }

  const onClickAdultsIncreaseBtn = () => {
    setAdultsCount(prevCount => prevCount + 1)
  }

  const onClickChildrensDecreaseBtn = () => {
    if (childrensCount > 0) {
      setChildrensCount(prevCount => prevCount - 1)
    }
  }

  const onClickChildrensIncreaseBtn = () => {
    setChildrensCount(prevCount => prevCount + 1)
  }

  const onClickInfantsDecreaseBtn = () => {
    if (infantsCount > 0) {
      setInfantsCount(prevCount => prevCount - 1)
    }
  }

  const onClickInfantsIncreaseBtn = () => {
    setInfantsCount(prevCount => prevCount + 1)
  }

  const onClickPreviousInGuestForm = () => {
    setOnSelectedStep(stepsList[1].stepId)
  }

  const onClickGuestNextBtn = () => {
    setOnSelectedStep(stepsList[3].stepId)
  }

  const onSubmitGuestForm = event => {
    event.preventDefault()
  }

  // TRAVEL ASSISTANCE

  const onChangeTravelAssistanceCheckbox = () => {
    setIsTravelAssitanceCheckboxChecked(prevValue => !prevValue)
  }

  const onChangeSelectTripValue = event => {
    setSelectedTripValue(event.target.value)
  }

  const onClickPreviousInTravelAssistance = () => {
    setOnSelectedStep(stepsList[2].stepId)
  }

  const onClickTravelAssistanceNextBtn = () => {
    setOnSelectedStep(stepsList[4].stepId)
  }

  const onSubmitTravelAssistanceForm = event => {
    event.preventDefault()
  }

  // CONFIRMATION

  const onClickCancelBookingBtn = () => {
    resetForm()
  }

  const onClickConfirmBookingBtn = () => {
    setOnSelectedStep('')
  }

  const onSubmitConfirmationPage = event => {
    event.preventDefault()
  }

  // CONFIRMED PAGE

  const onClickBookANewTrip = event => {
    event.preventDefault()
    resetForm()
  }

  // YOUR DETAILS FORM

  const renderYourDetailsForm = () => (
    <form onSubmit={onSubmitYourDetailsForm} className="your-details-container">
      <h1 className="your-details-heading">Your Details</h1>

      <p className="your-details-description">
        Enter your name and location details
      </p>

      <div className="your-details-form-container">
        <label className="your-details-label-text" htmlFor="name">
          Name
        </label>

        {!yourDetailsNameErrorMsg && (
          <div className="your-details-input-container">
            <input
              value={yourDetailsName}
              onChange={onChangeYourDetailsName}
              placeholder="Enter name"
              className="your-details-input-field"
              id="name"
              type="text"
            />
          </div>
        )}

        {yourDetailsNameErrorMsg && (
          <>
            <div className="your-details-input-container-error">
              <input
                value={yourDetailsName}
                onChange={onChangeYourDetailsName}
                placeholder="Enter name"
                className="your-details-input-field-error"
                id="name"
                type="text"
              />

              <HiOutlineExclamationCircle className="error-icon" />
            </div>

            <p className="name-error-text">Enter your name</p>
          </>
        )}

        <label className="your-details-label-text" htmlFor="startLocation">
          Start location
        </label>

        {!yourDetailsStartLocationErrorMsg && (
          <div className="your-details-input-container">
            <input
              value={yourDetailsStartLocation}
              onChange={onChangeYourDetailsStartLocation}
              placeholder="Enter Start Location"
              className="your-details-input-field"
              id="startLocation"
              type="text"
            />
          </div>
        )}

        {yourDetailsStartLocationErrorMsg && (
          <>
            <div className="your-details-input-container-error">
              <input
                value={yourDetailsStartLocation}
                onChange={onChangeYourDetailsStartLocation}
                placeholder="Enter Start Location"
                className="your-details-input-field-error"
                id="startLocation"
                type="text"
              />

              <HiOutlineExclamationCircle className="error-icon" />
            </div>

            <p className="name-error-text">Enter your start location</p>
          </>
        )}

        <label className="your-details-label-text" htmlFor="endLocation">
          End location
        </label>

        {!yourDetailsEndLocationErrorMsg && (
          <div className="your-details-input-container">
            <input
              value={yourDetailsEndLocation}
              onChange={onChangeYourDetailsEndLocation}
              placeholder="Enter End Location"
              className="your-details-input-field"
              id="endLocation"
              type="text"
            />
          </div>
        )}

        {yourDetailsEndLocationErrorMsg && (
          <>
            <div className="your-details-input-container-error">
              <input
                value={yourDetailsEndLocation}
                onChange={onChangeYourDetailsEndLocation}
                placeholder="Enter End Location"
                className="your-details-input-field-error"
                id="endLocation"
                type="text"
              />

              <HiOutlineExclamationCircle className="error-icon" />
            </div>

            <p className="name-error-text">Enter your End Location</p>
          </>
        )}

        <button
          type="button"
          onClick={onClickYourDetailsNextBtn}
          className="your-details-next-button"
        >
          Next
        </button>
      </div>
    </form>
  )

  // DATE SELECTION FORM

  const renderDateSelectionForm = () => (
    <form
      onSubmit={onSubmitDateSelectionForm}
      className="your-details-container"
    >
      <h1 className="your-details-heading">Date Selection</h1>

      <p className="your-details-description">
        Select your Start and End Date.
      </p>

      <div className="your-details-form-container">
        <label className="your-details-label-text" htmlFor="startDate">
          Start Date
        </label>

        {startDateInputErrorMsg ? (
          <>
            <input
              onChange={onChangeStartDateInput}
              id="startDate"
              className="date-input-field-error-msg"
              type="date"
              value={startDateInput}
            />

            <p className="start-date-error-msg">Select start date</p>
          </>
        ) : (
          <input
            onChange={onChangeStartDateInput}
            id="startDate"
            className="date-input-field"
            type="date"
            value={startDateInput}
          />
        )}

        <label className="your-details-label-text" htmlFor="endDate">
          End Date
        </label>

        {endDateInputErrorMsg || endDateLessThanError ? (
          <>
            <input
              onChange={onChangeEndDateInput}
              id="endDate"
              className="date-input-field-error-msg"
              type="date"
              value={endDateInput}
            />

            {endDateInputErrorMsg && (
              <p className="start-date-error-msg">Select end date</p>
            )}

            {endDateLessThanError && (
              <p className="start-date-error-msg">
                The end date cannot be less than the start date
              </p>
            )}
          </>
        ) : (
          <input
            onChange={onChangeEndDateInput}
            id="endDate"
            className="date-input-field"
            type="date"
            value={endDateInput}
          />
        )}

        <div className="button-container">
          <button
            onClick={onClickPreviousInDateSelection}
            type="button"
            className="date-previous-btn"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={onClickDateSelectionNextBtn}
            className="your-details-next-button"
          >
            Next
          </button>
        </div>
      </div>
    </form>
  )

  // GUESTS FORM

  const renderGuestForm = () => (
    <form onSubmit={onSubmitGuestForm} className="your-details-container">
      <h1 className="your-details-heading">Guests</h1>

      <p className="your-details-description">Select your guests</p>

      <div className="your-details-form-container">
        <div className="adults-guest-container">
          <div className="adults-content-container">
            <p className="adults-text">Adults</p>

            <p className="adults-category-description">Age 13 or above</p>
          </div>

          <div className="increase-decrease-container">
            <button
              onClick={onClickAdultsDecreaseBtn}
              className="decrease-button"
              type="button"
            >
              -
            </button>

            <p className="adults-count-text">{adultsCount}</p>

            <button
              onClick={onClickAdultsIncreaseBtn}
              className="decrease-button"
              type="button"
            >
              +
            </button>
          </div>
        </div>

        <hr className="adults-bottom-horizontal-line" />

        <div className="adults-guest-container">
          <div className="adults-content-container">
            <p className="adults-text">Children</p>

            <p className="adults-category-description">Age 2-12</p>
          </div>

          <div className="increase-decrease-container">
            <button
              onClick={onClickChildrensDecreaseBtn}
              className="decrease-button"
              type="button"
            >
              -
            </button>

            <p className="adults-count-text">{childrensCount}</p>

            <button
              onClick={onClickChildrensIncreaseBtn}
              className="decrease-button"
              type="button"
            >
              +
            </button>
          </div>
        </div>

        <hr className="adults-bottom-horizontal-line" />

        <div className="adults-guest-container">
          <div className="adults-content-container">
            <p className="adults-text">Infants</p>

            <p className="adults-category-description">Under 2</p>
          </div>

          <div className="increase-decrease-container">
            <button
              onClick={onClickInfantsDecreaseBtn}
              className="decrease-button"
              type="button"
            >
              -
            </button>

            <p className="adults-count-text">{infantsCount}</p>

            <button
              onClick={onClickInfantsIncreaseBtn}
              className="decrease-button"
              type="button"
            >
              +
            </button>
          </div>
        </div>

        <div className="button-container">
          <button
            onClick={onClickPreviousInGuestForm}
            type="button"
            className="date-previous-btn"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={onClickGuestNextBtn}
            className="your-details-next-button"
          >
            Next
          </button>
        </div>
      </div>
    </form>
  )

  // TRAVEL ASSISTANCE FORM

  const renderTravelAssistanceForm = () => (
    <form
      onSubmit={onSubmitTravelAssistanceForm}
      className="your-details-container"
    >
      <h1 className="your-details-heading">Travel Assistance</h1>

      <p className="your-details-description">Select your Travel Assistance.</p>

      <div className="your-details-form-container">
        <div className="checkbox-container">
          <input
            className="input-checkbox"
            checked={isTravelAssitanceCheckboxChecked}
            onChange={onChangeTravelAssistanceCheckbox}
            id="checkbox"
            type="checkbox"
          />

          <label className="checkbox-label" htmlFor="checkbox">
            Travel Assistance Needed
          </label>
        </div>

        {isTravelAssitanceCheckboxChecked && (
          <div className="select-container">
            <label className="select-label" htmlFor="select">
              Travel Assistance
            </label>

            <select
              id="select"
              className="select-input"
              onChange={onChangeSelectTripValue}
              value={selectedTripValue}
            >
              {travelAssistanceList.map(eachTravel => (
                <option value={eachTravel.value} key={eachTravel.value}>
                  {eachTravel.displayText}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="button-container">
          <button
            onClick={onClickPreviousInTravelAssistance}
            type="button"
            className="date-previous-btn"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={onClickTravelAssistanceNextBtn}
            className="your-details-next-button"
          >
            Next
          </button>
        </div>
      </div>
    </form>
  )

  // CONFIRMATION FORM

  const renderConfirmationForm = () => (
    <form
      onSubmit={onSubmitConfirmationPage}
      className="your-details-container"
    >
      <h1 className="your-details-heading">Confirmation</h1>

      <p className="your-details-description">Confirm your details</p>

      <div className="your-details-form-container">
        <div className="confirmation-name-container">
          <p className="name-heading">Name:</p>

          <p className="confirmed-name">{yourDetailsName}</p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">Start Location:</p>

          <p className="confirmed-name">{yourDetailsStartLocation}</p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">End Location:</p>

          <p className="confirmed-name">{yourDetailsEndLocation}</p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">Start Date:</p>

          <p className="confirmed-name">{startDateInput}</p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">End Date:</p>

          <p className="confirmed-name">{endDateInput}</p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">Guests:</p>

          <p className="confirmed-name">
            {adultsCount + childrensCount + infantsCount}
          </p>
        </div>

        <div className="confirmation-name-container">
          <p className="name-heading">Travel Assistance:</p>

          <p className="confirmed-name">
            {isTravelAssitanceCheckboxChecked
              ? selectedTripValue
              : 'Not needed'}
          </p>
        </div>

        <div className="button-container">
          <button
            onClick={onClickCancelBookingBtn}
            type="button"
            className="date-previous-btn"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onClickConfirmBookingBtn}
            className="your-details-next-button"
          >
            Confirm
          </button>
        </div>
      </div>
    </form>
  )

  // CONFIRMED BOOKING FORM

  const renderConfirmedBookingForm = () => (
    <div className="confirmed-form-container-lg">
      <form onSubmit={onClickBookANewTrip} className="confirmed-page-container">
        <img
          className="confirmed-image"
          src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
          alt="success"
        />

        <h1 className="awesome-text">Awesome!</h1>

        <p className="booking-confirmed-description">
          Your booking has been confirmed.
        </p>

        <button className="book-a-new-trip-button" type="submit">
          Book New Trip
        </button>
      </form>
    </div>
  )

  // ==================================================
  // RENDER CURRENT STEP
  // ==================================================

  const renderBookNowSteps = () => {
    switch (onSelectedStep) {
      case stepsList[0].stepId:
        return renderYourDetailsForm()

      case stepsList[1].stepId:
        return renderDateSelectionForm()

      case stepsList[2].stepId:
        return renderGuestForm()

      case stepsList[3].stepId:
        return renderTravelAssistanceForm()

      case stepsList[4].stepId:
        return renderConfirmationForm()

      default:
        return renderConfirmedBookingForm()
    }
  }

  // ==================================================
  // COMPLETED STEP LOGIC
  // ==================================================

  const currentStep = stepsList.find(
    eachStep => eachStep.stepId === onSelectedStep,
  )

  const currentStepNumber = currentStep ? currentStep.step : 6

  // ==================================================
  // MAIN
  // ==================================================

  return (
    <>
      <div className="book-a-new-trip-container-sm">
        <header className="nav-container">
          <nav className="lg-header-container">
            <h1 className="lg-header-heading">Travel Trip</h1>
          </nav>
        </header>

        <div className="book-a-new-trip-content-container">
          <div className="book-a-new-trip-steps-container-lg">
            <div className="left-container-lg">
              <ul className="steps-list-container">
                {stepsList.map(eachStep => {
                  const selectedBackgroundColor =
                    eachStep.stepId === onSelectedStep
                      ? 'horizontal-line horizontal-line-background-color'
                      : 'horizontal-line'

                  return (
                    <li className="horizontal-line-item" key={eachStep.stepId}>
                      <hr className={selectedBackgroundColor} />
                    </li>
                  )
                })}
              </ul>

              <ul className="steps-list-container-lg">
                {stepsList.map(eachStep => {
                  const selectedBackgroundColor =
                    eachStep.stepId === onSelectedStep
                      ? 'steps-count-lg steps-selected-count-lg'
                      : 'steps-count-lg'

                  const selectedDisplayTextColor =
                    eachStep.stepId === onSelectedStep
                      ? 'steps-display-text-lg steps-selected-display-text-lg'
                      : 'steps-display-text-lg'

                  const isCompleted = eachStep.step < currentStepNumber

                  return (
                    <li className="steps-list-item-lg" key={eachStep.stepId}>
                      {isCompleted ? (
                        <img
                          className="completed-img"
                          src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
                          alt={eachStep.displayText}
                        />
                      ) : (
                        <p className={selectedBackgroundColor}>
                          {eachStep.step}
                        </p>
                      )}

                      <p className={selectedDisplayTextColor}>
                        {eachStep.displayText}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="right-container-lg">{renderBookNowSteps()}</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TravelTrip
