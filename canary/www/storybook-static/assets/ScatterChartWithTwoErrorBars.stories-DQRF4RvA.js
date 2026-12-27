import{R as r}from"./iframe-pfFaXb-B.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-MSROM76A.js";import{C as d}from"./CartesianGrid-DnIzK54G.js";import{X as c}from"./XAxis-D0SJFLWW.js";import{Y as y}from"./YAxis-DKbrzCEP.js";import{S as h}from"./Scatter-D0jbX2Vf.js";import{E as e}from"./ErrorBar-Cfg9VxXK.js";import{T as u}from"./Tooltip-B213JBeD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-QaWXtzsD.js";import"./zIndexSlice-DxHOohK1.js";import"./resolveDefaultProps-BgOpIhv5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEi6OsD4.js";import"./index-CEVetVr0.js";import"./index-Dr8FHHs0.js";import"./axisSelectors-D83uifTx.js";import"./viewport-CuoDSXvv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-S5gatU7K.js";import"./index-BRqYLPGB.js";import"./renderedTicksSlice-u7FP56AY.js";import"./index-Bav568o1.js";import"./fillDefinitions-RPiL7b9u.js";import"./CartesianChart-Dk0sso9D.js";import"./chartDataContext-D7vns0CT.js";import"./CategoricalChart-C9rNT7HF.js";import"./getTicks-6EeLaPqc.js";import"./Text-DtY5sXKE.js";import"./ZIndexLayer-BaVMP4ph.js";import"./CartesianAxis-Cmwdv9Sx.js";import"./tags-1ets24TJ.js";import"./Layer-CGOAOsGv.js";import"./Label-DfDQv7pG.js";import"./types-CHKj8se9.js";import"./zoomAnimationRegistry-FL8YPPs4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BIKPef7T.js";import"./tooltipContext-rIl44ncm.js";import"./Curve-D5dQVvUi.js";import"./step-DWLU6zK8.js";import"./path-BBMZd4YL.js";import"./Symbols-BZf35w02.js";import"./symbol-DRlp77aa.js";import"./ActiveShapeUtils-Bg67g8DV.js";import"./ErrorBarContext-BEkclVsP.js";import"./activeRowSelectors-DdnLOQWx.js";import"./activeStyles-Df3JF5_x.js";import"./useAnimationId-CogPqYYD.js";import"./SetGraphicalItem-DBsa4NQr.js";import"./useEffectiveDataKey-9fKqGhTa.js";import"./CSSTransitionAnimate-CjIUulZF.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-cdrEhEL7.js";import"./Rectangle-BgF7OTQ0.js";import"./Sector-BJhIabTM.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
