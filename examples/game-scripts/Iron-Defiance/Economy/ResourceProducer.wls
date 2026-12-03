public class ResourceProducer : MonoBehaviour {
public int amount=5;
public float interval=2;
private float elapsed=0;
void Update(){elapsed+=Time.deltaTime;if(elapsed>=interval&&interval>0){elapsed=0;Events.Emit("resource.add",amount);}}
}
