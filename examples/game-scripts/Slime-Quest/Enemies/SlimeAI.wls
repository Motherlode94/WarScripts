public class SlimeAI : MonoBehaviour {
public float speed=2;
public float distance=3;
private Vector3 origin;
void Start(){origin=transform.position;} void Update(){float d=Mathf.PingPong(Time.time*speed,distance);
transform.position=new Vector3(origin.x+d,transform.position.y,origin.z);}
}
