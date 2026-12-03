public class OrderListener : MonoBehaviour {
public bool ordered=false;
public Vector3 destination;
void Start(){Events.On("unit.move","ReceiveOrder");Events.On("unit.stop","StopOrder");}
void ReceiveOrder(Vector3 value){destination=value;ordered=true;}
void StopOrder(){ordered=false;}
}
