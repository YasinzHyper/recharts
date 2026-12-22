import{R as r}from"./iframe-BwxvmasO.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BV2rt-_N.js";import{C as d}from"./CartesianGrid-DDU6BtQ3.js";import{X as c}from"./XAxis-BE3XbI2t.js";import{Y as y}from"./YAxis-DhmFSBg4.js";import{S as h}from"./Scatter-DUtmWn7d.js";import{E as e}from"./ErrorBar-qd2xtQNh.js";import{T as u}from"./Tooltip-ZI7qbAxm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-5BbnX7px.js";import"./zIndexSlice-OeoehqgX.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./axisSelectors-BJvmYUuP.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./Layer-SKlGMdyM.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./Label-BW4W5TrR.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CKwCDeMV.js";import"./tooltipContext-D7PXR7vi.js";import"./Curve-CLQC80wR.js";import"./step-DcuUm-9v.js";import"./path-BBMZd4YL.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./activeStyles-SH6DOaRh.js";import"./useAnimationId-B4wb4ruk.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./useEffectiveDataKey-DHTNAmJD.js";import"./CSSTransitionAnimate-CUlwR9c0.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D9I8g2nM.js";import"./Rectangle-Biah5BBS.js";import"./Sector-Bnl9UU-Y.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
