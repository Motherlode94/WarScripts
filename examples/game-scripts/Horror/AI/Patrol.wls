public class Patrol : MonoBehaviour {
public float speed=1;
public float distance=4;
private Vector3 origin;
void Start(){origin=transform.position;}
void Update(){transform.position=origin+new Vector3(Mathf.PingPong(Time.time*speed,distance),0,0);}
}
