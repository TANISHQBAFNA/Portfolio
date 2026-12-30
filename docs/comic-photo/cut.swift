import Foundation
import Vision
import CoreImage
// person cut out of each photo, on transparency
let ctx = CIContext()
for path in CommandLine.arguments.dropFirst() {
  let url = URL(fileURLWithPath: path)
  let handler = VNImageRequestHandler(url: url)
  let request = VNGenerateForegroundInstanceMaskRequest()
  try handler.perform([request])
  guard let r = request.results?.first else { print("no person in", path); continue }
  let buf = try r.generateMaskedImage(ofInstances: r.allInstances, from: handler, croppedToInstancesExtent: false)
  let out = url.deletingPathExtension().appendingPathExtension("cut.png")
  try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: buf), to: out, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
  print("cut", out.lastPathComponent)
}
