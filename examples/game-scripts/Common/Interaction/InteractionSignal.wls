public class InteractionSignal : MonoBehaviour {
public string eventName = "interact";
void Update(){if(Input.GetKeyDown("e"))Events.Emit(eventName);}
}
