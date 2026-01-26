import { gaugeCluster, scoreCounter } from "../..";
import { BlockDirections } from "./blockDirections";

const blockNav = new BlockDirections(10);
const objectivePanelText = document.getElementById("objectiveText");
// UI update
export function updateGaugeCluster(gameState, activeDelivery, car, path = null) 
{
    updateSpeedo(Math.abs(car.getVelocity() * car.getMaxSpeed() * 50).toFixed(0))
    gaugeCluster.setNumber("batteryPercentage", car.getPowerLevel().toFixed(0));
    gaugeCluster.setNumber("odemeter", car.distance.toFixed(0));

    const timeRemaining = activeDelivery 
        ? Math.max(0, activeDelivery.timeLimit - (Date.now() - activeDelivery.startTime) / 1000)
        : 0;
    // Convert that number of seconds to minutes & seconds
    const minutes   = Math.floor(timeRemaining / 60);
    const seconds   = Math.floor(timeRemaining % 60);

    // Pad each part with a leading zero if needed, then join them
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    gaugeCluster.setString("timeRemaining", formattedTime);
    gaugeCluster.setNumber("vehicleStatus", car.health);
    gaugeCluster.setNumber("deliveryStatus", car.packageHealth);

    objectivePanelText.textContent = gameState.objective;

    const navText = blockNav.getNavigationText(path, car.getPosition(), car.getRotation());
    if(navText.current != null)
    {
        gaugeCluster.setString("directions", navText.current);
    
        let directionArrow = 0;
        switch(navText.direction)
        {
            case "straight":
                directionArrow = 1;
            break;
            case "left":
                directionArrow = 3;
            break;
            case "right":
                directionArrow = 2;
            break;
            default:
                directionArrow = 0;
            break;
        }
    
        gaugeCluster.setNumber("directionArrow", directionArrow);
    
        

    }
    /*
    document.getElementById('speed').textContent = Math.abs(car.getVelocity() * 100).toFixed(1);
    document.getElementById('power').textContent = car.getPowerLevel().toFixed(0) + '%';
    document.getElementById('powerBar').style.width = car.getPowerLevel() + '%';

    
    const target = activeDelivery?.status === 0 ? 'Pickup' : 
                    activeDelivery?.status === 1 ? 'Dropoff' : 'None';
    document.getElementById('target').textContent = target;
    

    document.getElementById('time').textContent = timeRemaining.toFixed(0) + 's';
    
    document.getElementById('score').textContent = gameState.score + ' pts';

    const navText = blockNav.getNavigationText(path, car.getPosition(), car.getRotation());

    //console.log(navText.current);
    //console.log(navText.next);

    document.querySelector("#direction").textContent = path ? navText.current + (navText.next != "" ? ", " : "") + navText.next : "Finding next Delivery..."; 
    */
}

let interval = false;

function updateSpeedo(value)
{
    if(interval) return;
    gaugeCluster.setNumber("speed", value);
    interval = true;

    setTimeout(() => {interval = false}, 100);
}