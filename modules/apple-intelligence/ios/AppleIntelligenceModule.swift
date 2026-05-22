import ExpoModulesCore

#if canImport(FoundationModels)
import FoundationModels
#endif

public class AppleIntelligenceModule: Module {
  public func definition() -> ModuleDefinition {
    Name("AppleIntelligence")

    AsyncFunction("checkAvailability") { () -> [String: Any] in
      if #available(iOS 26.0, *) {
        #if canImport(FoundationModels)
        let model = SystemLanguageModel.default
        switch model.availability {
        case .available:
          return [
            "available": true,
            "reason": "ready",
            "iosVersion": ProcessInfo.processInfo.operatingSystemVersionString,
          ]
        case .unavailable(let reason):
          return [
            "available": false,
            "reason": "unavailable",
            "detail": String(describing: reason),
            "iosVersion": ProcessInfo.processInfo.operatingSystemVersionString,
          ]
        }
        #else
        return [
          "available": false,
          "reason": "framework_unavailable",
          "detail": "FoundationModels cannot be imported in this build",
        ]
        #endif
      } else {
        return [
          "available": false,
          "reason": "ios_version_too_old",
          "iosVersion": ProcessInfo.processInfo.operatingSystemVersionString,
        ]
      }
    }

    AsyncFunction("respondTo") { (prompt: String) -> [String: Any] in
      if #available(iOS 26.0, *) {
        #if canImport(FoundationModels)
        let model = SystemLanguageModel.default
        guard case .available = model.availability else {
          return [
            "ok": false,
            "error": "Foundation Models not available on this device",
          ]
        }

        let started = Date()
        do {
          let session = LanguageModelSession(model: model)
          let response = try await session.respond(to: prompt)
          let elapsedMs = Int(Date().timeIntervalSince(started) * 1000)
          return [
            "ok": true,
            "content": response.content,
            "elapsedMs": elapsedMs,
          ]
        } catch {
          return [
            "ok": false,
            "error": "\(error)",
          ]
        }
        #else
        return [
          "ok": false,
          "error": "FoundationModels framework not importable",
        ]
        #endif
      } else {
        return [
          "ok": false,
          "error": "Requires iOS 26 or later",
        ]
      }
    }
  }
}
