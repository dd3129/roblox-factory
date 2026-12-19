// Menu presses and clicks aimed at ONE window of ONE process. Refuses to click if another window is on top.
// Build: swiftc -o ui ui.swift   (the app running the session needs Accessibility permission)
//   ui list 0                            windows on screen: pid, window id, title, size
//   ui menu  <pid> File "Publish As"     press a menu item
//   ui wait  <pid> "<title part>" <secs> print the window id once it shows (-1 if it never does)
//   ui click <pid> <window id> <x> <y>   click at a point inside that window (points = screenshot pixels / 2)
//   ui gone  <pid> <window id> <secs>    true once the window has closed
// Picture of one window: screencapture -x -o -l<window id> out.png
import AppKit
import ApplicationServices
let A=CommandLine.arguments
func die(_ s:String)->Never{print("STOP:",s);exit(1)}
func attr(_ e:AXUIElement,_ k:String)->AnyObject?{var v:AnyObject?;AXUIElementCopyAttributeValue(e,k as CFString,&v);return v}
func kids(_ e:AXUIElement)->[AXUIElement]{attr(e,kAXChildrenAttribute) as? [AXUIElement] ?? []}
func title(_ e:AXUIElement)->String{attr(e,kAXTitleAttribute) as? String ?? ""}
typealias W=(pid:Int32,id:Int,name:String,b:CGRect)
func wins()->[W]{(CGWindowListCopyWindowInfo([.optionOnScreenOnly,.excludeDesktopElements],kCGNullWindowID) as? [[String:Any]] ?? []).filter{(0...8).contains($0["kCGWindowLayer"] as? Int ?? 99)}.map{(($0["kCGWindowOwnerPID"] as! NSNumber).int32Value,($0["kCGWindowNumber"] as! NSNumber).intValue,$0["kCGWindowName"] as? String ?? "",CGRect(dictionaryRepresentation:$0["kCGWindowBounds"] as! CFDictionary)!)}}
func until(_ t:Double,_ f:()->Bool)->Bool{let e=Date().addingTimeInterval(t);while Date()<e{if f(){return true};RunLoop.current.run(until:Date().addingTimeInterval(0.05))};return f()}
func front(_ pid:Int32){let ax=AXUIElementCreateApplication(pid);let ok=until(5){NSRunningApplication(processIdentifier:pid)?.activate(options:[.activateAllWindows]);AXUIElementSetAttributeValue(ax,kAXFrontmostAttribute as CFString,kCFBooleanTrue);return (attr(ax,kAXFrontmostAttribute) as? Bool)==true};if !ok{die("could not focus \(pid)")}}
let pid=Int32(A[2])!
switch A[1]{
case "list": for w in wins() where !w.name.isEmpty {print(w.pid,w.id,w.name,"\(Int(w.b.width))x\(Int(w.b.height))")}
case "menu": // menu <pid> <Menu> <Item>
  front(pid);guard let bar=attr(AXUIElementCreateApplication(pid),kAXMenuBarAttribute) else{die("no menu bar")}
  guard let m=kids(bar as! AXUIElement).first(where:{title($0)==A[3]}),let menu=kids(m).first,let it=kids(menu).first(where:{title($0)==A[4]}) else{die("no such item")}
  print("pressed",title(it),AXUIElementPerformAction(it,kAXPressAction as CFString).rawValue)
case "wait": // wait <pid> <title part> <secs>
  var id = -1;_=until(Double(A[4])!){if let w=wins().first(where:{$0.pid==pid&&$0.name.contains(A[3])}){id=w.id;return true};return false};print(id)
case "gone": print(until(Double(A[4])!){!wins().contains{$0.pid==pid&&$0.id==Int(A[3])!}})
case "click": // click <pid> <window id> <x> <y> inside that window
  front(pid);let wid=Int(A[3])!;guard let w=wins().first(where:{$0.pid==pid&&$0.id==wid}) else{die("window gone")}
  let p=CGPoint(x:w.b.minX+Double(A[4])!,y:w.b.minY+Double(A[5])!)
  if !until(3,{wins().first{$0.b.contains(p)}?.id==wid}){die("another window is on top: \(String(describing:wins().first{$0.b.contains(p)}))")}
  for t in [CGEventType.mouseMoved,.leftMouseDown,.leftMouseUp]{CGEvent(mouseEventSource:nil,mouseType:t,mouseCursorPosition:p,mouseButton:.left)!.post(tap:.cghidEventTap);usleep(90000)};print("clicked",p)
default:die("?")}
