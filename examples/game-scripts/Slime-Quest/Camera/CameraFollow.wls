public class CameraFollow : MonoBehaviour {
public GameObject player;
public float smooth=5;
public Vector3 offset=new Vector3(0,0,0);
void LateUpdate(){if(player==null)return;
transform.position=Vector3.Lerp(transform.position,player.transform.position+offset,Mathf.Clamp01(Time.deltaTime*smooth));}
}
