public class MovingPlatform : MonoBehaviour {
public float distance=4;
public float speed=1;
public bool vertical=false;
private Vector3 origin;
void Start(){origin=transform.position;} void Update(){float d=Mathf.PingPong(Time.time*speed,distance);
if(vertical)transform.position=origin+new Vector3(0,d,0);
else transform.position=origin+new Vector3(d,0,0);}
}
