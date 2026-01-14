import { BlockDirections } from "./blockDirections";

const blockNav = new BlockDirections(10);
// UI update
export function updateGaugeCluster(gameState, activeDelivery, car, path = null) {
    document.getElementById('speed').textContent = Math.abs(car.getVelocity() * 100).toFixed(1);
    document.getElementById('power').textContent = car.getPowerLevel().toFixed(0) + '%';
    document.getElementById('powerBar').style.width = car.getPowerLevel() + '%';
    
    const target = activeDelivery?.status === 0 ? 'Pickup' : 
                    activeDelivery?.status === 1 ? 'Dropoff' : 'None';
    document.getElementById('target').textContent = target;
    
    const timeRemaining = activeDelivery 
        ? Math.max(0, activeDelivery.timeLimit - (Date.now() - activeDelivery.startTime) / 1000)
        : 0;
    document.getElementById('time').textContent = timeRemaining.toFixed(0) + 's';
    
    document.getElementById('score').textContent = gameState.score + ' pts';

    const navText = blockNav.getNavigationText(path, car.getPosition(), car.getRotation());

    //console.log(navText.current);
    //console.log(navText.next);

    document.querySelector("#direction").textContent = path ? navText.current + (navText.next != "" ? ", " : "") + navText.next : "Finding next Delivery..."; 
}